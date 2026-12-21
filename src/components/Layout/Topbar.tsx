'use client';

import { Bell, Search } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-20 border-b border-zinc-800 bg-[#09090B]/80 backdrop-blur-xl flex items-center justify-between px-8">

      <div className="relative w-[420px]">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          type="text"
          placeholder="Pesquisar..."
          className="w-full h-12 bg-zinc-900 border border-zinc-800 rounded-2xl pl-12 pr-4 text-sm outline-none focus:border-zinc-600 transition-all"
        />

      </div>

      <div className="flex items-center gap-4">

        <button className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-all">
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 h-12 rounded-2xl">
          
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"></div>

          <div>
            <p className="text-sm font-medium">
              Marck Mell
            </p>

            <p className="text-xs text-zinc-500">
              Administrador
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}
