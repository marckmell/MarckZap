'use client';

import Sidebar from '@/components/Layout/Sidebar';
import Topbar from '@/components/Layout/Topbar';
import MetricCard from '@/components/Dashboard/MetricCard';
import LeadTable from '@/components/Dashboard/LeadTable';
import ChartPlaceholder from '@/components/Dashboard/ChartPlaceholder';
import OCRUpload from '@/components/Dashboard/OCRUpload';

const conversionData = [
  { name: 'Jan', value: 400 },
  { name: 'Fev', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Abr', value: 800 },
  { name: 'Mai', value: 500 },
  { name: 'Jun', value: 900 },
];

const sourceData = [
  { name: 'WhatsApp', value: 450 },
  { name: 'Instagram', value: 300 },
  { name: 'Facebook', value: 200 },
  { name: 'Google', value: 150 },
  { name: 'Outros', value: 100 },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-[#09090B] text-white overflow-hidden">
      
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        
        <Topbar />

        <main className="flex-1 overflow-y-auto p-8 space-y-8">

          <section>
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight">
                Dashboard IA
              </h1>

              <p className="text-zinc-400 mt-2">
                Controle inteligente de leads, automações e conversões.
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <MetricCard
              title="Leads"
              value="1.284"
              growth="+12%"
            />

            <MetricCard
              title="Conversões"
              value="432"
              growth="+8%"
            />

            <MetricCard
              title="Atendimento IA"
              value="98%"
              growth="+3%"
            />

            <MetricCard
              title="Receita"
              value="R$ 12.450"
              growth="+18%"
            />

          </section>

          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            <ChartPlaceholder title="Conversões Mensais" data={conversionData} />

            <ChartPlaceholder title="Leads por Origem" data={sourceData} />

          </section>

          <section>
            <OCRUpload />
          </section>

          <section>
            <LeadTable />
          </section>

        </main>

      </div>

    </div>
  );
}
