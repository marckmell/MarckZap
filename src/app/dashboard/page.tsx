'use client';

import { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/Layout/Sidebar';
import Topbar from '@/components/Layout/Topbar';
import MetricCard from '@/components/Dashboard/MetricCard';
import LeadTable from '@/components/Dashboard/LeadTable';
import ChartPlaceholder from '@/components/Dashboard/ChartPlaceholder';
import OCRUpload from '@/components/Dashboard/OCRUpload';
import { supabase } from '@/lib/supabase';
import { Lead, LEAD_STATUS_LABEL, LeadStatus } from '@/types/lead';
import { isDemo, demoLeads } from '@/lib/demo';

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>(isDemo ? demoLeads : []);
  const [messageCount, setMessageCount] = useState(isDemo ? 128 : 0);
  const [loaded, setLoaded] = useState(isDemo);

  useEffect(() => {
    if (isDemo) return;
    (async () => {
      const [{ data: leadRows }, { count }] = await Promise.all([
        supabase
          .from('leads')
          .select('id, name, email, phone, status, value, created_at')
          .order('created_at', { ascending: false }),
        supabase.from('messages').select('id', { count: 'exact', head: true }),
      ]);
      setLeads((leadRows as Lead[]) ?? []);
      setMessageCount(count ?? 0);
      setLoaded(true);
    })();
  }, []);

  const stats = useMemo(() => {
    const converted = leads.filter((l) => l.status === 'convertido');
    const revenue = converted.reduce((sum, l) => sum + (l.value ?? 0), 0);
    const rate = leads.length ? Math.round((converted.length / leads.length) * 100) : 0;

    const byMonth = MONTHS.map((name) => ({ name, value: 0 }));
    for (const lead of leads) {
      const d = new Date(lead.created_at);
      if (d.getFullYear() === new Date().getFullYear()) byMonth[d.getMonth()].value += 1;
    }

    const byStatus = (Object.keys(LEAD_STATUS_LABEL) as LeadStatus[]).map((status) => ({
      name: LEAD_STATUS_LABEL[status],
      value: leads.filter((l) => l.status === status).length,
    }));

    return { converted: converted.length, revenue, rate, byMonth, byStatus };
  }, [leads]);

  const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  return (
    <div className="flex h-screen bg-[#09090B] text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          <section>
            <h1 className="text-4xl font-bold tracking-tight">Dashboard IA</h1>
            <p className="text-zinc-400 mt-2">
              Controle inteligente de leads, automações e conversões.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <MetricCard title="Leads" value={loaded ? String(leads.length) : '—'} growth="total" />
            <MetricCard title="Conversões" value={loaded ? String(stats.converted) : '—'} growth={`${stats.rate}%`} />
            <MetricCard title="Mensagens" value={loaded ? String(messageCount) : '—'} growth="chat" />
            <MetricCard title="Receita" value={loaded ? brl(stats.revenue) : '—'} growth="convertidos" />
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <ChartPlaceholder title="Leads por mês" data={stats.byMonth} />
            <ChartPlaceholder title="Leads por status" data={stats.byStatus} />
          </section>

          <section>
            <OCRUpload />
          </section>

          <section>
            <LeadTable leads={leads} />
          </section>
        </main>
      </div>
    </div>
  );
}
