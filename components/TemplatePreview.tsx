import { TemplateData } from '@/lib/templates';

export default function TemplatePreview({ t }: { t: TemplateData }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-ink-line bg-[#0b0b10] shadow-panel"
      style={{ ['--accent' as string]: t.accent }}
    >
      {/* fake browser chrome */}
      <div className="flex items-center gap-2 border-b border-ink-line bg-ink-panel px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#4d4f5c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4d4f5c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4d4f5c]" />
        <span className="ml-3 rounded-md bg-ink px-3 py-1 font-mono text-[10px] text-steel-500">
          {t.business.toLowerCase().replace(/\s+/g, '')}.com
        </span>
      </div>

      {/* mock site */}
      <div className="bg-[#f7f7f5] text-[#17181d]">
        {/* mini nav */}
        <div className="flex items-center justify-between border-b border-black/5 px-8 py-5">
          <span className="font-display text-sm font-semibold tracking-tight">
            {t.business}
          </span>
          <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-widest text-[#5b5d68] sm:flex">
            {t.sections.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <span
            className="rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white"
            style={{ backgroundColor: t.accent }}
          >
            {t.sections[t.sections.length - 1]}
          </span>
        </div>

        {/* mini hero */}
        <div className="px-8 py-14 text-center sm:py-20">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.25em]"
            style={{ color: t.accent }}
          >
            {t.category}
          </span>
          <h2 className="mx-auto mt-4 max-w-md font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {t.tagline}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-[#5b5d68]">
            A live preview of the {t.name.toLowerCase()} layout — the exact
            structure your finished site could be built from.
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <span
              className="rounded-full px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-white"
              style={{ backgroundColor: t.accent }}
            >
              Primary action
            </span>
            <span className="rounded-full border border-black/10 px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#5b5d68]">
              Learn more
            </span>
          </div>
        </div>

        {/* mini content grid */}
        <div className="grid grid-cols-1 gap-3 border-t border-black/5 px-8 py-8 sm:grid-cols-3">
          {t.sections.slice(0, 3).map((s) => (
            <div
              key={s}
              className="rounded-xl border border-black/5 bg-white p-5"
            >
              <div
                className="h-1.5 w-8 rounded-full"
                style={{ backgroundColor: t.accent }}
              />
              <p className="mt-3 font-display text-sm font-semibold">{s}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7a7c86]">
                Placeholder content block styled to this template&apos;s
                spacing and type system.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
