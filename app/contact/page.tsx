import type { Metadata } from 'next';
import { BADGE, CONTACT } from '@/lib/profile';
import { COPY } from '@/lib/copy';
import { EnquiryForm } from '@/components/contact/enquiry-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell Abdul Fadiga about your project: four short steps, about two minutes.',
  alternates: { canonical: '/contact' },
};

const FACT = 'border-t border-hairline pt-4';
const LABEL = 'font-mono text-[12px] text-muted';

export default function ContactPage() {
  return (
    <main className="px-5 pb-10 pt-32 md:px-8 md:pt-40">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[clamp(48px,6vw,92px)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
            Tell me about the project
          </h1>
          <p className="mt-6 max-w-[44ch] text-[19px] leading-relaxed text-ink/80">{COPY.contactIntro}</p>

          <p className={`mt-14 ${LABEL}`}>Email</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-1 block font-display text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.045em] text-ink hover:text-leaf"
          >
            {CONTACT.email}
          </a>

          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <div className={FACT}>
              <p className={LABEL}>Where</p>
              <p className="mt-2 text-[17px] leading-snug text-ink">{COPY.contactWhere}</p>
            </div>
            <div className={FACT}>
              <p className={LABEL}>Reply</p>
              <p className="mt-2 text-[17px] leading-snug text-ink">{COPY.contactReply}</p>
            </div>
            <div className={FACT}>
              <p className={LABEL}>Now</p>
              <p className="mt-2 flex items-center gap-2 text-[17px] leading-snug text-ink">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-leaf" />
                {BADGE.availability}
              </p>
            </div>
          </div>
        </div>

        <EnquiryForm />
      </div>
    </main>
  );
}
