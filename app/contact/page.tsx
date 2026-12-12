import type { Metadata } from "next";
import BookingWidget from "@/components/BookingWidget";
import ContactForm from "@/components/ContactForm";
import LatencyPing from "@/components/LatencyPing";
import { contact } from "@/lib/terminal-data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-sm text-primary-light">~/contact $ ping me</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Let&apos;s build together
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Send me a message, or book a quick chat below.
      </p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <div className="space-y-6">
          <LatencyPing />

          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="font-mono text-xs text-primary-light">{"// elsewhere"}</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary-light"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-muted transition-colors hover:text-primary-light"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <BookingWidget />
      </div>
    </section>
  );
}