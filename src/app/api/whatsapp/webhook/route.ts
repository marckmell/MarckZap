// src/app/api/whatsapp/webhook/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Recebe eventos da Evolution API. Configure o webhook da instância para
// apontar para https://seu-dominio/api/whatsapp/webhook
export async function POST(req: NextRequest) {
  const data = await req.json();

  if (data.event === 'messages.upsert') {
    const { instance, data: message } = data;
    const text =
      message?.message?.conversation ||
      message?.message?.extendedTextMessage?.text;
    const remoteJid: string | undefined = message?.key?.remoteJid;
    const phone = remoteJid?.split('@')[0];
    const fromMe: boolean = Boolean(message?.key?.fromMe);

    if (!text || !phone || fromMe) {
      return NextResponse.json({ success: true, ignored: true });
    }

    const { data: company } = await supabase
      .from('companies')
      .select('id')
      .eq('whatsapp_instance', instance)
      .single();

    if (company) {
      // Encontra ou cria o lead pelo telefone
      let { data: lead } = await supabase
        .from('leads')
        .select('id')
        .eq('company_id', company.id)
        .eq('phone', phone)
        .maybeSingle();

      if (!lead) {
        const { data: created } = await supabase
          .from('leads')
          .insert({
            company_id: company.id,
            name: message.pushName || phone,
            phone,
            status: 'novo',
          })
          .select('id')
          .single();
        lead = created;
      }

      await supabase.from('messages').insert({
        company_id: company.id,
        lead_id: lead?.id ?? null,
        content: text,
        role: 'user',
      });

      if (lead) {
        await supabase
          .from('leads')
          .update({ last_interaction: new Date().toISOString() })
          .eq('id', lead.id);
      }
    }
  }

  return NextResponse.json({ success: true });
}
