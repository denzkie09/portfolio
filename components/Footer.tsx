import Link from "next/link";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display text-2xl">John Denlie Pahang</p>
          <p className="mt-2 font-serif text-sm text-muted">
            Web developer in Cebu, Philippines.
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/denzkie09"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-text"
            >
              GitHub ↗
            </a>
          </li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-6 pb-8 text-xs text-muted">
        © 2026 John Denlie Pahang
      </p>
    </footer>
  );
}