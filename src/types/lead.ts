export type LeadStatus = 'novo' | 'contato' | 'convertido' | 'perdido';

export interface Lead {
  id: string;
  company_id?: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: LeadStatus;
  value: number | null;
  expected_close_date?: string | null;
  last_interaction?: string | null;
  created_at: string;
}

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  novo: 'Novo',
  contato: 'Em atendimento',
  convertido: 'Convertido',
  perdido: 'Perdido',
};
