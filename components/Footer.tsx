export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p className="font-mono">
          © {new Date().getFullYear()} John Denlie Pahang
        </p>
        <a
          href="https://github.com/denzkie09"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-primary-light"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}