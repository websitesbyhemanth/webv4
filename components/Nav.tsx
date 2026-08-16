'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/templates', label: 'Templates' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/85 backdrop-blur-md border-b border-ink-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Websites by Hemanth"
            width={40}
            height={40}
            className="rounded-full transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <span className="font-display text-[15px] tracking-wide text-steel-200">
            Websites <span className="text-azure-500">by</span> Hemanth
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`link-draw font-body text-sm ${
                pathname === l.href ? 'text-steel-100' : 'text-steel-400'
              } hover:text-steel-100 transition-colors`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center rounded-full bg-blue-gradient px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            Start a Project
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`h-px w-6 bg-steel-200 transition-transform duration-300 ${
              open ? 'translate-y-[3.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`h-px w-6 bg-steel-200 transition-transform duration-300 ${
              open ? '-translate-y-[3.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink-line bg-ink px-6 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-3 font-body text-sm text-steel-300 hover:bg-ink-panel hover:text-steel-100"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 rounded-full bg-blue-gradient px-5 py-3 text-center font-mono text-xs uppercase tracking-widest text-white"
          >
            Start a Project
          </Link>
        </nav>
      )}
    </header>
  );
}
