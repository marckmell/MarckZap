'use client';

import React from 'react';
import { Search, Filter, MoreHorizontal } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  status: 'Novo' | 'Em Atendimento' | 'Convertido' | 'Perdido';
  value: string;
  date: string;
}

const leads: Lead[] = [
  { id: '1', name: 'Ana Silva', email: 'ana.silva@example.com', status: 'Convertido', value: 'R$ 1.200', date: '24/05/2024' },
  { id: '2', name: 'Bruno Costa', email: 'bruno.costa@example.com', status: 'Em Atendimento', value: 'R$ 850', date: '23/05/2024' },
  { id: '3', name: 'Carla Souza', email: 'carla.souza@example.com', status: 'Novo', value: 'R$ 2.100', date: '23/05/2024' },
  { id: '4', name: 'Diego Lima', email: 'diego.lima@example.com', status: 'Perdido', value: 'R$ 450', date: '22/05/2024' },
  { id: '5', name: 'Elena Martins', email: 'elena.martins@example.com', status: 'Convertido', value: 'R$ 3.400', date: '21/05/2024' },
];

const statusStyles = {
  'Novo': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Em Atendimento': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Convertido': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Perdido': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export default function LeadTable() {
  return (
    <div className="w-full bg-[#111113]/50 border border-zinc-800 rounded-3xl overflow-hidden backdrop-blur-sm">
      {/* Table Header / Controls */}
      <div className="p-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Buscar leads..."
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm text-zinc-300 outline-none focus:border-zinc-600 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-400 bg-zinc-900 border border-zinc-800 rounded-xl hover:text-white hover:bg-zinc-800 transition-all">
            <Filter size={16} />
            Filtros
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-800">
              <th className="px-6 py-4 font-medium">Lead</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Valor</th>
              <th className="px-6 py-4 font-medium">Data</th>
              <th className="px-6 py-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {leads.map((lead) => (
              <tr key={lead.id} className="group hover:bg-zinc-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-zinc-200">{lead.name}</span>
                    <span className="text-xs text-zinc-500">{lead.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyles[lead.status]}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-300">
                  {lead.value}
                </td>
                <td className="px-6 py-4 text-sm text-zinc-500">
                  {lead.date}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-zinc-800">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination Placeholder */}
      <div className="p-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
        <span>Mostrando {leads.length} de {leads.length} leads</span>
        <div className="flex gap-2">
          <button className="px-3 py-1 rounded border border-zinc-800 hover:bg-zinc-800 transition-colors disabled:opacity-50" disabled>Anterior</button>
          <button className="px-3 py-1 rounded border border-zinc-800 hover:bg-zinc-800 transition-colors">Próxima</button>
        </div>
      </div>
    </div>
  );
}
