import { Lead } from '@/types/lead';

// Modo demonstração: NEXT_PUBLIC_DEMO_MODE=1 libera o painel com dados de
// exemplo, sem Supabase e sem login. Serve para testar a interface.
// Nunca ative em produção com dados reais.
export const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === '1';

const daysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

export const demoLeads: Lead[] = [
  { id: 'demo-1', company_id: 'demo', name: 'Ana Silva', email: 'ana@exemplo.com', phone: '5519999990001', status: 'convertido', value: 1200, created_at: daysAgo(40), last_interaction: daysAgo(1) },
  { id: 'demo-2', company_id: 'demo', name: 'Bruno Costa', email: 'bruno@exemplo.com', phone: '5519999990002', status: 'contato', value: 850, created_at: daysAgo(25), last_interaction: daysAgo(0) },
  { id: 'demo-3', company_id: 'demo', name: 'Carla Souza', email: 'carla@exemplo.com', phone: '5519999990003', status: 'novo', value: 2100, created_at: daysAgo(10), last_interaction: daysAgo(0) },
  { id: 'demo-4', company_id: 'demo', name: 'Diego Lima', email: 'diego@exemplo.com', phone: '5519999990004', status: 'perdido', value: 450, created_at: daysAgo(60), last_interaction: daysAgo(30) },
  { id: 'demo-5', company_id: 'demo', name: 'Elena Martins', email: 'elena@exemplo.com', phone: '5519999990005', status: 'convertido', value: 3400, created_at: daysAgo(5), last_interaction: daysAgo(2) },
  { id: 'demo-6', company_id: 'demo', name: 'Fábio Rocha', email: 'fabio@exemplo.com', phone: '5519999990006', status: 'novo', value: 990, created_at: daysAgo(2), last_interaction: daysAgo(0) },
];

export const demoMessages: Record<string, { id: string; role: 'user' | 'assistant'; content: string; created_at: string }[]> = {
  'demo-2': [
    { id: 'm1', role: 'user', content: 'Oi! Vocês atendem no sábado?', created_at: daysAgo(0) },
    { id: 'm2', role: 'assistant', content: 'Olá, Bruno! Atendemos sim, das 8h às 12h. Quer que eu agende um horário para você?', created_at: daysAgo(0) },
    { id: 'm3', role: 'user', content: 'Quero sim, umas 10h pode ser?', created_at: daysAgo(0) },
  ],
  'demo-3': [
    { id: 'm4', role: 'user', content: 'Quanto custa o plano mensal?', created_at: daysAgo(0) },
  ],
};

export const demoReply =
  'Obrigado pela mensagem! (resposta simulada do modo demonstração — com a sua chave de IA configurada, quem responde é o modelo de verdade)';
