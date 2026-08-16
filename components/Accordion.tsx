'use client';

import { useState } from 'react';

export default function Accordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink-line overflow-hidden rounded-2xl border border-ink-line">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className="bg-ink-panel/40">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 px-7 py-5 text-left transition-colors duration-300 hover:bg-ink-panel"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-medium text-steel-100">
                {item.q}
              </span>
              <span
                className={`shrink-0 font-mono text-lg text-azure-500 transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            <div
              className="grid transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
              }}
            >
              <div className="overflow-hidden">
                <p className="px-7 pb-6 font-body text-sm leading-relaxed text-steel-400">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
