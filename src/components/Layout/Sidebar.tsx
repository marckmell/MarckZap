'use client';

import {
  LayoutDashboard,
  Users,
  Bot,
  MessageCircle,
  BarChart3,
  Settings
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Users, label: 'Leads' },
  { icon: Bot, label: 'IA' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Settings, label: 'Configurações' },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-[#111113] border-r border-zinc-800 flex flex-col">

      <div className="h-20 flex items-center px-8 border-b border-zinc-800">
        <h1 className="text-2xl font-bold tracking-tight">
          MARCKZAP
        </h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all duration-300"
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.label}
              </span>
            </button>
          );
        })}

      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="rounded-2xl bg-zinc-900 p-4">
          <p className="text-sm text-zinc-400">
            IA ativa e operacional
          </p>

          <div className="mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>

            <span className="text-sm font-medium">
              Online
            </span>
          </div>
        </div>
      </div>

    </aside>
  );
}
