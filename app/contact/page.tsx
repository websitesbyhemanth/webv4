import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch about a new website project — email, call, or send a message directly.',
};

export default function Contact() {
  return (
    <section className="border-b border-ink-line">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-steel-100 md:text-5xl">
              Let&apos;s build something.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-md font-body text-steel-400 leading-relaxed">
              Tell me a bit about your business and what you need, and
              I&apos;ll follow up personally — usually within a day.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10 space-y-5">
              <a
                href="mailto:websitesbyhemanth@gmail.com"
                className="group flex items-center gap-4 rounded-xl border border-ink-line p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure-500/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-azure-500/10 text-azure-400">
                  <MailIcon />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-steel-500">
                    Email
                  </span>
                  <span className="block font-body text-sm text-steel-200 group-hover:text-steel-100">
                    websitesbyhemanth@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="tel:12063877385"
                className="group flex items-center gap-4 rounded-xl border border-ink-line p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure-500/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-azure-500/10 text-azure-400">
                  <PhoneIcon />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-steel-500">
                    Phone
                  </span>
                  <span className="block font-body text-sm text-steel-200 group-hover:text-steel-100">
                    (206) 387-7385
                  </span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 rounded-xl bg-ink-soft p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-steel-500">
                Response time
              </p>
              <p className="mt-2 font-body text-sm text-steel-400">
                Messages sent through the form go straight to my inbox — most
                get a reply within 24 hours.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}
