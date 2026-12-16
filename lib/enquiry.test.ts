import { describe, expect, it } from 'vitest';
import { canContinue, composeMessage, emptyEnquiry, STAGES, TIMELINES } from './enquiry';

describe('composeMessage', () => {
  it('folds the choices into the message the contact API already accepts', () => {
    const msg = composeMessage({
      ...emptyEnquiry,
      services: ['UI/UX design', 'Frontend engineering'],
      stage: STAGES[0],
      timeline: TIMELINES[1],
      message: 'We need a booking app.',
    });
    expect(msg).toBe(
      `Services: UI/UX design, Frontend engineering\nStage: ${STAGES[0]}\nTimeline: ${TIMELINES[1]}\n\nWe need a booking app.`,
    );
  });
});

describe('canContinue', () => {
  it('needs at least one service on step 1', () => {
    expect(canContinue(0, emptyEnquiry)).toBe(false);
    expect(canContinue(0, { ...emptyEnquiry, services: ['Design systems'] })).toBe(true);
  });
  it('needs a stage and a timeline on step 2', () => {
    expect(canContinue(1, { ...emptyEnquiry, stage: STAGES[0] })).toBe(false);
    expect(canContinue(1, { ...emptyEnquiry, stage: STAGES[0], timeline: TIMELINES[0] })).toBe(true);
  });
  it('needs a name, a valid email and a message on step 3', () => {
    const base = { ...emptyEnquiry, name: 'Ada', email: 'ada@example.com', message: 'Hi' };
    expect(canContinue(2, base)).toBe(true);
    expect(canContinue(2, { ...base, email: 'not-an-email' })).toBe(false);
    expect(canContinue(2, { ...base, name: '  ' })).toBe(false);
  });
});
