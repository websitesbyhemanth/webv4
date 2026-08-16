import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Skyline from '@/components/Skyline';

const STATS = [
  { value: '3', label: 'Starting price tiers' },
  { value: '10', label: 'Ready-made template styles' },
  { value: '48hr', label: 'Typical first-draft turnaround' },
  { value: '100%', label: 'Built around your business' },
];

const SERVICES = [
  {
    tag: 'Design',
    title: 'Custom-designed, not templated',
    body: 'Every site is laid out around your brand, your customers, and what you actually sell — not a recycled theme with your logo dropped in.',
  },
  {
    tag: 'Build',
    title: 'Fast, modern, mobile-first',
    body: 'Built with the same technology large companies use, so your site loads quickly and looks sharp on every phone, tablet, and laptop.',
  },
  {
    tag: 'Grow',
    title: 'Made to bring in customers',
    body: 'Clear calls to action, easy contact paths, and structure search engines can actually read — so the site works, not just looks nice.',
  },
  {
    tag: 'Support',
    title: 'A real person you can reach',
    body: 'Direct access to the person who built your site. Updates, tweaks, and questions get answered — not routed through a support queue.',
  },
];

const PROCESS = [
  {
    step: 'Brief',
    title: 'Tell me about the business',
    body: 'A short call or message about what you do, who your customers are, and what the site needs to accomplish.',
  },
  {
    step: 'Design',
    title: 'Pick a direction',
    body: 'I put together a first look based on a template style suited to your business, then adjust it around your feedback.',
  },
  {
    step: 'Build',
    title: 'The site gets built',
    body: 'Pages, forms, and content come together into a fast, working site — with progress shared as it happens.',
  },
  {
    step: 'Launch',
    title: 'Go live',
    body: 'The site is connected to your domain and published, with a walkthrough so you know how everything works.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-line">
        <div className="bp-grid bp-grid-fade absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-azure-500/20 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-20 md:pt-28">
          <Reveal>
            <p className="eyebrow mb-6 text-center">Web design &amp; development studio</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mx-auto max-w-3xl text-center font-display text-4xl font-semibold leading-[1.12] tracking-tight text-steel-100 md:text-6xl">
              Building websites <br className="hidden md:block" />
              that <span className="text-silverblue">build businesses.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-center font-body text-base leading-relaxed text-steel-400 md:text-lg">
              I design and build professional websites for small and growing
              companies — at a price that actually fits a small business
              budget. Good design, real functionality, no bloated agency fees.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/templates"
                className="btn-primary w-full rounded-full bg-blue-gradient px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                Browse templates
              </Link>
              <Link
                href="/pricing"
                className="w-full rounded-full border border-ink-line px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest text-steel-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure-500/60 hover:text-steel-100 sm:w-auto"
              >
                See pricing
              </Link>
            </div>
          </Reveal>
        </div>

        <Skyline className="relative h-24 w-full text-azure-500 md:h-36" />
      </section>

      {/* Stats */}
      <section className="border-b border-ink-line bg-ink-soft">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="text-center md:text-left">
                <p className="font-display text-3xl font-semibold text-metal md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-steel-500">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Overview / What I do */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="eyebrow">What I do</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-steel-100 md:text-4xl">
            Affordable websites, built the right way
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 max-w-2xl font-body text-steel-400">
            A lot of small businesses either overpay a big agency or end up
            with a stiff drag-and-drop template that looks like everyone
            else&apos;s. Websites by Hemanth sits in between — a hand-built
            site, designed around your business, at a price that respects
            your budget.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="bp-card group h-full rounded-2xl p-8">
                <span className="font-mono text-[11px] uppercase tracking-widest text-azure-500">
                  {s.tag}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-steel-100">
                  {s.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-steel-400">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-ink-line bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="eyebrow">How it works</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-steel-100 md:text-4xl">
              From first message to launch
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 100}>
                <div className="group relative">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-azure-500">0{i + 1}</span>
                    <div className="section-line flex-1" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-steel-100 transition-transform duration-300 group-hover:translate-x-1">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-steel-500">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="bp-grid bp-grid-fade absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-steel-100 md:text-4xl">
              Have a business that needs a real website?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-xl font-body text-steel-400">
              Let&apos;s talk about what you need. Most projects start with a
              quick, free conversation about your business and your goals.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <Link
              href="/contact"
              className="btn-primary mt-8 inline-block rounded-full bg-blue-gradient px-8 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
            >
              Get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
