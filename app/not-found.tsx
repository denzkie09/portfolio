import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm text-muted">Error 404</p>
      <h1 className="mt-3 text-6xl sm:text-8xl">Page not found.</h1>
      <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-text/80">
        That address doesn&apos;t lead anywhere on this site. The page may have
        moved, or the link may have a typo.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link
          href="/"
          className="bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-deep"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="border-b border-border pb-1 transition hover:border-primary-light"
        >
          See the projects
        </Link>
      </div>
    </section>
  );
}