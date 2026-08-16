import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { templates } from '@/lib/templates';

export const metadata = {
  title: 'Templates',
  description:
    '10 website styles to start from — pick one and see a live preview of the layout before we customize it for your business.',
};

const FEATURES = [
  {
    title: 'Contact & lead forms',
    body: 'Forms that email you the moment someone reaches out — name, message, and details, delivered straight to your inbox.',
  },
  {
    title: 'Online scheduling',
    body: 'Booking widgets so customers can grab a time on your calendar without a back-and-forth phone call.',
  },
  {
    title: 'Mobile-first layouts',
    body: 'Every page is built to look right on a phone first, since that is where most of your visitors will land.',
  },
  {
    title: 'Search engine basics',
    body: 'Pages structured so Google can actually read and rank them, with the on-page setup done correctly from day one.',
  },
  {
    title: 'Photo galleries & menus',
    body: 'Clean grids for product photos, portfolios, or menus that stay organized as you add more over time.',
  },
  {
    title: 'Analytics & tracking',
    body: 'Simple visitor analytics wired in from launch, so you can see how many people are visiting and where from.',
  },
];

export default function Templates() {
  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="eyebrow">Templates</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-steel-100 md:text-5xl">
              10 starting points. All fully customized.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl font-body text-steel-400">
              Every project starts from one of these layout styles, then gets
              rebuilt around your brand, content, and colors — nothing goes
              live looking like a stock template. Click a style to see a live
              preview of the layout in action.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 6) * 70}>
                <Link
                  href={`/templates/${t.slug}`}
                  className="bp-card group flex h-full flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-steel-500">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                        style={{ backgroundColor: t.accent }}
                      />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-steel-100">
                      {t.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-steel-500">
                      {t.category}
                    </p>
                    <p className="mt-4 font-body text-sm leading-relaxed text-steel-400">
                      {t.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-azure-500">
                    <span>View live preview</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="eyebrow">Add anything you need</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold text-steel-100 md:text-4xl">
              Features I build into every site
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="bp-card h-full rounded-2xl p-7">
                  <h3 className="font-display text-base font-semibold text-steel-100">
                    {f.title}
                  </h3>
                  <p className="mt-2.5 font-body text-sm leading-relaxed text-steel-400">
                    {f.body}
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
