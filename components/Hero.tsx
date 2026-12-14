import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-12 pt-20 sm:pt-28">
      <h1 className="max-w-4xl text-6xl sm:text-8xl">
        From the repair bench to the browser.
      </h1>
      <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-text/80 sm:text-2xl">
        I&apos;m John Denlie Pahang, a web developer in Cebu. I spent three years
        repairing computers and setting up networks, taught myself the web
        stack, and have also written smart contracts for an Ethereum staking
        platform.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link
          href="/projects"
          className="bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-deep"
        >
          See the projects
        </Link>
        <Link
          href="/contact"
          className="border-b border-border pb-1 transition hover:border-primary-light"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}