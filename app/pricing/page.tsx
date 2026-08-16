import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Pricing',
  description:
    'Three straightforward website packages — $400, $600, and $900 — plus domain options and optional add-ons.',
};

const TIERS = [
  {
    name: 'Starter',
    price: '$400',
    tagline: 'A clean, single-purpose site to get you online properly.',
    features: [
      'Up to 3 pages (e.g. Home, About, Contact)',
      'Custom design from a template style',
      'Mobile-friendly, responsive layout',
      'Basic contact form',
      'Free subdomain hosting setup',
      '1 round of revisions',
    ],
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$600',
    tagline: 'The most popular option — a full site built to convert.',
    features: [
      'Up to 6 pages (Home, About, Services, Contact, FAQ, +1)',
      'Fully custom design & copy polish',
      'Contact form with email delivery',
      'Online scheduling / booking integration',
      'Basic SEO setup (titles, descriptions, structure)',
      '2 rounds of revisions',
      'Google Analytics setup',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$900',
    tagline: 'A complete, feature-rich site for a growing business.',
    features: [
      'Up to 10 pages, including a Templates-style gallery',
      'Fully custom design system for your brand',
      'Advanced contact & booking forms',
      'Photo gallery, menu, or product grid',
      'Priority build timeline',
      'Unlimited revisions during build',
      '30 days of post-launch support',
    ],
    highlighted: false,
  },
];

const ADDONS = [
  { name: 'Extra page', price: '$50' },
  { name: 'Logo design', price: '$75' },
  { name: 'Copywriting (per page)', price: '$50' },
  { name: 'Advanced booking / scheduling system', price: '$75' },
  { name: 'Email newsletter signup integration', price: '$50' },
  { name: 'Monthly maintenance & updates', price: '$60/mo' },
  { name: 'Rush delivery', price: '$100' },
  { name: 'Custom animations / interactions', price: '$75' },
];

export default function Pricing() {
  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="eyebrow text-center">Pricing</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mx-auto mt-3 max-w-2xl text-center font-display text-4xl font-semibold text-steel-100 md:text-5xl">
              Simple packages, honest prices
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-5 max-w-xl text-center font-body text-steel-400">
              Every package includes a custom-designed site built around your
              business. Pick the tier that matches how much site you need —
              add extras any time.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 100}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl p-8 transition-all duration-300 ${
                    tier.highlighted
                      ? 'border-2 border-azure-500 bg-ink-panel shadow-glow'
                      : 'bp-card'
                  }`}
                >
                  {tier.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-gradient px-4 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold text-steel-100">
                    {tier.name}
                  </h3>
                  <p className="mt-3 font-display text-4xl font-semibold text-metal">
                    {tier.price}
                  </p>
                  <p className="mt-3 font-body text-sm text-steel-400">
                    {tier.tagline}
                  </p>

                  <ul className="mt-7 flex-1 space-y-3">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 font-body text-sm text-steel-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-azure-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`btn-primary mt-8 inline-block rounded-full px-6 py-3 text-center font-mono text-xs uppercase tracking-widest transition-transform duration-300 hover:-translate-y-0.5 ${
                      tier.highlighted
                        ? 'bg-blue-gradient text-white shadow-glow-sm'
                        : 'border border-ink-line text-steel-200 hover:border-azure-500/60'
                    }`}
                  >
                    Get started
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Domains */}
      <section className="border-b border-ink-line bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <div>
                <p className="eyebrow">Domains</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-steel-100">
                  Getting your web address sorted
                </h2>
                <p className="mt-4 font-body text-steel-400 leading-relaxed">
                  Every site needs an address. There are two ways to handle
                  it, and I&apos;ll walk you through whichever fits your
                  business best.
                </p>
              </div>
            </Reveal>

            <div className="space-y-5">
              <Reveal delay={80}>
                <div className="bp-card rounded-2xl p-7">
                  <h3 className="font-display text-base font-semibold text-steel-100">
                    Free subdomain
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-steel-400">
                    Your site goes live on a free hosted address (for
                    example, yourbusiness.websitesbyhemanth.com) at no extra
                    cost — a good option to launch quickly or keep costs at
                    zero while you get started.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={140}>
                <div className="bp-card rounded-2xl p-7">
                  <h3 className="font-display text-base font-semibold text-steel-100">
                    Custom domain
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-steel-400">
                    Register your own domain (yourbusiness.com) through a
                    registrar like GoDaddy, Namecheap, or Google Domains —
                    typically around $12&ndash;$20 per year, paid directly to
                    the registrar. I&apos;ll handle connecting it to your
                    site at no extra charge.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="eyebrow">Add-ons</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold text-steel-100 md:text-4xl">
            Extras, priced individually
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 max-w-xl font-body text-steel-400">
            Most add-ons run between $50 and $100 and can be added to any
            package, at any point — before launch or after.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 divide-y divide-ink-line overflow-hidden rounded-2xl border border-ink-line">
            {ADDONS.map((a) => (
              <div
                key={a.name}
                className="flex items-center justify-between px-7 py-4 transition-colors duration-300 hover:bg-ink-panel"
              >
                <span className="font-body text-sm text-steel-300">
                  {a.name}
                </span>
                <span className="font-mono text-sm text-azure-500">
                  {a.price}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
