import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'About',
  description:
    "Meet Hemanth — a high schooler and self-taught web designer building affordable, professional websites for small businesses.",
};

const VALUES = [
  {
    title: 'Design first',
    body: 'Every project starts with how it looks and feels — clean layouts, real typography, and a site that feels considered, not thrown together.',
  },
  {
    title: 'Built to work',
    body: 'A good-looking site that does not function well is not a good site. Forms, links, and pages get tested until everything just works.',
  },
  {
    title: 'Honest pricing',
    body: 'No inflated agency rates. Straightforward packages that make sense for a small business budget, explained clearly up front.',
  },
];

export default function About() {
  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <Reveal>
              <p className="eyebrow">About</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-steel-100 md:text-5xl">
                Hi, I&apos;m Hemanth.
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 space-y-5 font-body text-steel-400 leading-relaxed">
                <p>
                  I&apos;m a high schooler with a genuine obsession for web
                  design — the kind that started as a curiosity about how
                  websites actually work and turned into hours spent
                  refining layouts, typography, and the small interactions
                  that make a site feel polished rather than generic.
                </p>
                <p>
                  Over the past few years I&apos;ve taught myself modern web
                  development from the ground up and put it into practice on
                  a growing list of real projects — building sites for local
                  businesses, student organizations, and personal ventures,
                  each one sharpening how I think about design, structure,
                  and what actually makes a website useful to the people
                  running the business behind it.
                </p>
                <p>
                  I started Websites by Hemanth because I saw a gap: small
                  businesses often can&apos;t justify a five-figure agency
                  quote, but they still deserve a site that looks
                  professional and works properly. That&apos;s exactly what
                  I build — custom, modern websites at a price that makes
                  sense, backed by someone who genuinely cares about getting
                  the details right.
                </p>
                <p>
                  When I&apos;m not designing, I&apos;m usually studying how
                  other well-built products and sites are put together —
                  always looking for the next detail worth stealing and
                  making better.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="btn-primary rounded-full bg-blue-gradient px-6 py-3 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Work with me
                </Link>
                <Link
                  href="/templates"
                  className="rounded-full border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-steel-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-azure-500/60 hover:text-steel-100"
                >
                  See my work
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
              <div className="bp-grid absolute inset-0 rounded-full opacity-40" style={{ maskImage: 'radial-gradient(circle, black 55%, transparent 75%)' }} />
              <div className="absolute inset-6 animate-floaty rounded-full bg-azure-500/10 blur-2xl" />
              <Image
                src="/logo.png"
                alt="Websites by Hemanth logo"
                width={340}
                height={340}
                className="relative rounded-full border border-ink-line shadow-panel"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="eyebrow">How I work</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold text-steel-100 md:text-4xl">
              What every project is built on
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="bp-card h-full rounded-2xl p-8">
                  <span className="font-mono text-xs text-azure-500">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-steel-100">
                    {v.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-steel-400">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
