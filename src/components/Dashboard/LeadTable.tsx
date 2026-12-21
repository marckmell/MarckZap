'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Lead, LEAD_STATUS_LABEL, LeadStatus } from '@/types/lead';

const statusStyles: Record<LeadStatus, string> = {
  novo: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  contato: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  convertido: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  perdido: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

const brl = (v: number | null) =>
  (v ?? 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        (l.email ?? '').toLowerCase().includes(q) ||
        (l.phone ?? '').includes(q),
    );
  }, [leads, query]);

  return (
    <div className="w-full bg-[#111113]/50 border border-zinc-800 rounded-3xl overflow-hidden backdrop-blur-sm">
      <div className="p-6 border-b border-zinc-800">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar leads..."
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-zinc-300 outline-none focus:border-zinc-600 transition-all"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-800">
              <th className="px-6 py-4 font-medium">Lead</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Valor</th>
              <th className="px-6 py-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {filtered.map((lead) => (
              <tr key={lead.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-zinc-200">{lead.name}</span>
                    <span className="text-xs text-zinc-500">{lead.email ?? lead.phone ?? ''}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyles[lead.status] ?? statusStyles.novo}`}>
                    {LEAD_STATUS_LABEL[lead.status] ?? lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-300">{brl(lead.value)}</td>
                <td className="px-6 py-4 text-sm text-zinc-500">
                  {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-sm text-zinc-500">
                  Nenhum lead ainda. Leads criados no CRM ou vindos do WhatsApp aparecem aqui.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-zinc-800 text-xs text-zinc-500">
        Mostrando {filtered.length} de {leads.length} leads
      </div>
    </div>
  );
}
