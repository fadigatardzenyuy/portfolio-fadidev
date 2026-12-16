import Image from 'next/image';
import { CONTACT } from '@/lib/profile';
import { ContactForm } from '@/components/contact-form';

export function Cta() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-3 pt-28 md:px-6 md:pt-36">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[28px] bg-forest p-7 text-paper md:p-12">
          <h2 id="contact-heading" className="font-display text-[clamp(40px,6vw,92px)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Let&apos;s build something <span className="text-lime">useful.</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-paper/75">
            Tell me what you&apos;re building, or email{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-semibold text-lime underline underline-offset-4">
              {CONTACT.email}
            </a>
            .
          </p>
          <div className="mt-10 rounded-[20px] bg-paper p-5 text-ink md:p-7">
            <ContactForm />
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-lime">
          <Image
            src="/badge/portrait-cutout.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
