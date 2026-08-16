import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-azure-500">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold text-steel-100 md:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 font-body text-steel-400">
        The page you&apos;re looking for may have been moved or never
        existed.
      </p>
      <Link
        href="/"
        className="btn-primary mt-8 inline-block rounded-full bg-blue-gradient px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5"
      >
        Back to home
      </Link>
    </section>
  );
}
