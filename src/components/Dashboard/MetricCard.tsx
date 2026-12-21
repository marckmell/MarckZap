'use client';

import { ArrowUpRight } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  growth: string;
}

export default function MetricCard({
  title,
  value,
  growth
}: MetricCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 transition-all duration-300 hover:border-zinc-700 hover:scale-[1.02]">

      <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/10 blur-3xl rounded-full"></div>

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <p className="text-sm font-medium text-zinc-400">
            {title}
          </p>

          <div className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1">
            
            <ArrowUpRight
              size={14}
              className="text-emerald-400"
            />

            <span className="text-xs font-semibold text-emerald-400">
              {growth}
            </span>

          </div>

        </div>

        <div className="mt-8">

          <h2 className="text-4xl font-bold tracking-tight text-white">
            {value}
          </h2>

        </div>

      </div>

    </div>
  );
}
