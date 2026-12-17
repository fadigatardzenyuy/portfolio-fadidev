import { describe, expect, it } from 'vitest';
import { BADGE, BIO, CONTACT, EXPERIENCE, PITCH, SKILLS, SOCIALS, TESTIMONIALS } from './profile';

describe('profile content', () => {
  it('keeps the pitch verbatim', () => {
    expect(PITCH).toBe("Hi, I'm Abdul Fadiga. I design and build fast, reliable web products for startups, teams and founders.");
  });
  it('carries the badge text from the spec', () => {
    expect(BADGE).toEqual({
      name: 'Abdul Fadiga',
      role: 'Full-Stack & DevOps Engineer',
      studio: 'FadidevStudio',
      availability: 'Available for roles & freelance',
      email: 'fadidevstudio@gmail.com',
      location: 'Bamenda, Cameroon',
    });
  });
  it('keeps the three real testimonials', () => {
    expect(TESTIMONIALS.map((t) => t.name)).toEqual(['Vivian Tangem', 'Nkeng Stephane', 'Bongfen Eric']);
    expect(TESTIMONIALS[0].initials).toBe('VT');
  });
  it('has experience, skills, bio and contact', () => {
    expect(EXPERIENCE.map((e) => e.org)).toEqual([
      'Zigex',
      'Rinork',
      'SEED — Skills Enhancement and Empowerment through Digitalization',
      'GDG On Campus Bamenda',
    ]);
    expect(SKILLS).toContain('Figma');
    expect(BIO).toMatch(/^I care as much about how something looks and feels/);
    expect(CONTACT.email).toBe('fadidevstudio@gmail.com');
    expect(SOCIALS.map((s) => s.label)).toEqual(['GitHub', 'LinkedIn', 'X']);
  });
});
