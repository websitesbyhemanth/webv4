import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Accordion from '@/components/Accordion';

export const metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about pricing, timelines, domains, and how projects work.',
};

const FAQS = [
  {
    q: 'How long does a website take to build?',
    a: 'Most Starter sites take about 1 week from kickoff to launch. Growth and Premium packages typically run 1.5–3 weeks, depending on how much content and how many rounds of feedback are needed. Rush delivery is available as an add-on.',
  },
  {
    q: 'Do I need to already have a domain name?',
    a: 'No. If you already own one, I can connect it during the build. If not, we can launch on a free subdomain to start, or I can walk you through registering a custom domain through GoDaddy or a similar registrar.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'A short description of your business, any existing branding (logo, colors, photos), and the text or general idea of what each page should say. If you do not have finished copy, I can help put it together as part of the build.',
  },
  {
    q: 'Can I make changes after the site is live?',
    a: 'Yes. Small text and image updates are handled quickly after launch, and the Premium package includes 30 days of support. Ongoing monthly maintenance is also available as an add-on for larger or more frequent changes.',
  },
  {
    q: 'Will my website work well on phones?',
    a: 'Yes — every site is built mobile-first, meaning it is designed to look and function correctly on phones and tablets first, then scaled up for desktop screens.',
  },
  {
    q: 'How does payment work?',
    a: 'Projects start with a deposit to begin work, with the remaining balance due at launch. Exact terms are confirmed together before the project kicks off.',
  },
  {
    q: 'Can you match my existing brand colors and logo?',
    a: 'Yes. If you have existing branding, it gets built directly into the site. If you do not have a logo yet, logo design is available as an add-on.',
  },
  {
    q: 'What if I am not sure which template style fits my business?',
    a: 'That is normal — most clients aren\u2019t sure at first. Send a quick message about your business through the contact page and I will recommend a style that fits before any work begins.',
  },
];

export default function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="eyebrow text-center">FAQ</p>
      </Reveal>
      <Reveal delay={80}>
        <h1 className="mt-3 text-center font-display text-4xl font-semibold text-steel-100 md:text-5xl">
          Common questions
        </h1>
      </Reveal>
      <Reveal delay={140}>
        <p className="mx-auto mt-5 max-w-xl text-center font-body text-steel-400">
          Can&apos;t find what you&apos;re looking for? Reach out directly and
          I&apos;ll get back to you personally.
        </p>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-14">
          <Accordion items={FAQS} />
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="btn-primary inline-block rounded-full bg-blue-gradient px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            Ask a question
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
