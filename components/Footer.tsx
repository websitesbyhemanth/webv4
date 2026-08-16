import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Websites by Hemanth"
                width={38}
                height={38}
                className="rounded-full"
              />
              <span className="font-display text-sm tracking-wide text-steel-200">
                Websites <span className="text-azure-500">by</span> Hemanth
              </span>
            </div>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-steel-500">
              Custom-built, affordable websites engineered to help small
              businesses look bigger, load faster, and convert more visitors
              into customers.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">Sitemap</p>
            <ul className="space-y-2.5 font-body text-sm text-steel-400">
              <li><Link href="/" className="link-draw hover:text-steel-100">Home</Link></li>
              <li><Link href="/about" className="link-draw hover:text-steel-100">About</Link></li>
              <li><Link href="/templates" className="link-draw hover:text-steel-100">Templates</Link></li>
              <li><Link href="/pricing" className="link-draw hover:text-steel-100">Pricing</Link></li>
              <li><Link href="/faq" className="link-draw hover:text-steel-100">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2.5 font-body text-sm text-steel-400">
              <li>
                <a href="mailto:websitesbyhemanth@gmail.com" className="link-draw hover:text-steel-100">
                  websitesbyhemanth@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:12063877385" className="link-draw hover:text-steel-100">
                  (206) 387-7385
                </a>
              </li>
              <li><Link href="/contact" className="link-draw hover:text-steel-100">Send a message</Link></li>
            </ul>
          </div>
        </div>

        <div className="section-line my-10" />

        <div className="flex flex-col items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-steel-600 md:flex-row">
          <span>&copy; {new Date().getFullYear()} Websites by Hemanth. All rights reserved.</span>
          <span>Designed &amp; built in-house</span>
        </div>
      </div>
    </footer>
  );
}
