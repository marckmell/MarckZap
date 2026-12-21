'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Sidebar from '@/components/Layout/Sidebar';
import { supabase } from '@/lib/supabase';
import { Lead } from '@/types/lead';
import { isDemo, demoLeads, demoMessages, demoReply } from '@/lib/demo';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at: string;
}

export default function ChatDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selected, setSelected] = useState<Lead | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDemo) { setLeads(demoLeads); return; }
    supabase
      .from('leads')
      .select('id, company_id, name, email, phone, status, value, created_at')
      .order('last_interaction', { ascending: false, nullsFirst: false })
      .then(({ data }) => setLeads((data as Lead[]) ?? []));
  }, []);

  const loadMessages = useCallback(async (leadId: string) => {
    if (isDemo) { setMessages(demoMessages[leadId] ?? []); return; }
    const { data } = await supabase
      .from('messages')
      .select('id, role, content, created_at')
      .eq('lead_id', leadId)
      .order('created_at', { ascending: true });
    setMessages((data as ChatMessage[]) ?? []);
  }, []);

  useEffect(() => {
    if (selected) loadMessages(selected.id);
  }, [selected, loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || !selected || sending) return;
    setInput('');
    setSending(true);

    const history = [...messages, { id: 'tmp', role: 'user' as const, content: text, created_at: new Date().toISOString() }];
    setMessages(history);

    if (isDemo) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: `demo-${Date.now()}`, role: 'assistant', content: demoReply, created_at: new Date().toISOString() },
        ]);
        setSending(false);
      }, 800);
      return;
    }

    await supabase.from('messages').insert({
      company_id: selected.company_id,
      lead_id: selected.id,
      role: 'user',
      content: text,
    });

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro na IA');

      await supabase.from('messages').insert({
        company_id: selected.company_id,
        lead_id: selected.id,
        role: 'assistant',
        content: data.content,
      });
      await loadMessages(selected.id);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: 'err',
          role: 'assistant',
          content: `Não consegui responder agora (${error instanceof Error ? error.message : 'erro'}). Confira a chave da IA no .env.local.`,
          created_at: new Date().toISOString(),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-screen bg-[#09090B] text-white overflow-hidden">
      <Sidebar />

      <aside className="w-80 border-r border-zinc-800 flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-zinc-800">
          <h2 className="text-lg font-bold">Conversas</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {leads.map((lead) => (
            <button
              key={lead.id}
              onClick={() => setSelected(lead)}
              className={`w-full text-left px-6 py-4 border-b border-zinc-900 hover:bg-zinc-900 ${selected?.id === lead.id ? 'bg-zinc-900' : ''}`}
            >
              <div className="font-medium text-zinc-100">{lead.name}</div>
              <div className="text-xs text-zinc-500">{lead.phone ?? lead.email ?? ''}</div>
            </button>
          ))}
          {leads.length === 0 && (
            <p className="px-6 py-8 text-sm text-zinc-500">
              Nenhum lead ainda. Quando uma mensagem chegar pelo WhatsApp, a conversa aparece aqui.
            </p>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-zinc-800">
          <h2 className="text-lg font-bold">{selected ? selected.name : 'Selecione uma conversa'}</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-zinc-800 text-zinc-100'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {selected && messages.length === 0 && (
            <p className="text-sm text-zinc-500">Sem mensagens ainda. Escreva abaixo para testar a IA.</p>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="p-4 border-t border-zinc-800 flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            disabled={!selected || sending}
            placeholder={selected ? 'Digite a mensagem do cliente para testar a IA...' : 'Selecione uma conversa'}
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm outline-none focus:border-zinc-600 disabled:opacity-50"
          />
          <button
            onClick={send}
            disabled={!selected || sending}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-medium disabled:opacity-50"
          >
            {sending ? 'IA pensando...' : 'Enviar'}
          </button>
        </div>
      </main>
    </div>
  );
}
