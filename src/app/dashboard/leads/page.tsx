// src/app/dashboard/leads/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import KanbanColumn from '@/components/CRM/KanbanColumn';
import Sidebar from '@/components/Layout/Sidebar';
import { isDemo, demoLeads } from '@/lib/demo';

interface Lead {
  id: string;
  name: string;
  status: string;
  value: number;
  expected_close_date: string;
}

export default function PipelinePage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  const fetchLeads = async () => {
    if (isDemo) { setLeads(demoLeads as Lead[]); return; }
    const { data, error } = await supabase.from('leads').select('id, name, status, value, expected_close_date');
    if (data) setLeads(data);
  };

  useEffect(() => {
    const loadLeads = async () => {
      await fetchLeads();
    };
    loadLeads();
  }, []);

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    if (isDemo) {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l)));
      return;
    }
    await supabase.from('leads').update({ status: newStatus }).eq('id', leadId);
    fetchLeads();
  };

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex-grow p-8">
        <h1 className="text-2xl font-bold text-white mb-8">Pipeline de Vendas</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KanbanColumn title="Novos" status="novo" leads={leads} onStatusChange={updateLeadStatus} />
          <KanbanColumn title="Em contato" status="contato" leads={leads} onStatusChange={updateLeadStatus} />
          <KanbanColumn title="Convertidos" status="convertido" leads={leads} onStatusChange={updateLeadStatus} />
          <KanbanColumn title="Perdidos" status="perdido" leads={leads} onStatusChange={updateLeadStatus} />
        </div>
      </div>
    </div>
  );
}
