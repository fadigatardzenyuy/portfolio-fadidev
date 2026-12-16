/** The 4-step contact enquiry: Services → Scope → Details → Review. */

export const STAGES = ['A new product', 'A redesign', 'New features for an existing product', 'Not sure yet'] as const;
export const TIMELINES = ['As soon as possible', 'In 1 to 3 months', 'Flexible'] as const;

export type Enquiry = {
  services: string[];
  stage: string;
  timeline: string;
  name: string;
  email: string;
  message: string;
};

export const emptyEnquiry: Enquiry = { services: [], stage: '', timeline: '', name: '', email: '', message: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether the current step (0-based) is complete enough to move on. */
export function canContinue(step: number, e: Enquiry): boolean {
  if (step === 0) return e.services.length > 0;
  if (step === 1) return !!e.stage && !!e.timeline;
  if (step === 2) return !!e.name.trim() && EMAIL.test(e.email.trim()) && !!e.message.trim();
  return true;
}

/** The message body sent to /api/contact, which only accepts name, email and message. */
export function composeMessage(e: Enquiry): string {
  return `Services: ${e.services.join(', ')}\nStage: ${e.stage}\nTimeline: ${e.timeline}\n\n${e.message.trim()}`;
}
