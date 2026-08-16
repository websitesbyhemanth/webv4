import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import TemplatePreview from '@/components/TemplatePreview';
import { templates, getTemplate } from '@/lib/templates';

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const t = getTemplate(params.slug);
  if (!t) return {};
  return {
    title: t.name,
    description: t.description,
  };
}

export default function TemplateDetail({
  params,
}: {
  params: { slug: string };
}) {
  const t = getTemplate(params.slug);
  if (!t) notFound();

  const currentIndex = templates.findIndex((x) => x.slug === t.slug);
  const next = templates[(currentIndex + 1) % templates.length];

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <Link
          href="/templates"
          className="link-draw inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel-400 hover:text-steel-100"
        >
          &larr; All templates
        </Link>
      </Reveal>

      <div className="mt-8 flex flex-col justify-between gap-6 border-b border-ink-line pb-10 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span
              className="font-mono text-[11px] uppercase tracking-widest"
              style={{ color: t.accent }}
            >
              {t.category}
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="mt-2 font-display text-4xl font-semibold text-steel-100 md:text-5xl">
              {t.name}
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-xl font-body text-steel-400">
              {t.description}
            </p>
          </Reveal>
        </div>
        <Reveal delay={160}>
          <Link
            href="/contact"
            className="btn-primary inline-block whitespace-nowrap rounded-full bg-blue-gradient px-6 py-3 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            Build this style for me
          </Link>
        </Reveal>
      </div>

      <Reveal delay={100}>
        <div className="mt-12">
          <TemplatePreview t={t} />
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-10 flex flex-wrap gap-2">
          {t.sections.map((s) => (
            <span
              key={s}
              className="rounded-full border border-ink-line px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-steel-400"
            >
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div className="mt-16 flex items-center justify-between border-t border-ink-line pt-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-steel-500">
            Next style
          </p>
          <Link
            href={`/templates/${next.slug}`}
            className="link-draw font-display text-lg font-semibold text-steel-200 hover:text-steel-100"
          >
            {next.name} &rarr;
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
