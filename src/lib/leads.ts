import type { SourceTag } from '../data/types';

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  interest?: 'commercial' | 'medical' | 'other';
  message?: string;
  sourceTag: SourceTag;
  lang: string;
  pageUrl: string;
  submittedAt: string;
}

/** Posts to VITE_LEAD_WEBHOOK_URL when set; otherwise logs. Swap for CRM SDK later. */
export async function submitLead(payload: LeadPayload): Promise<void> {
  const url = import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined;
  if (!url) { console.info('[lead]', payload); return; }
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`Lead submission failed (${res.status})`);
}
