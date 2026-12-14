import type { Metadata } from "next";
import BookingWidget from "@/components/BookingWidget";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { contact } from "@/lib/terminal-data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const linkClass =
    "border-b border-border pb-0.5 transition-colors hover:border-primary-light";

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader
        title="Get in touch"
        intro="The form below goes straight to my inbox. You can also email me directly, or book a short call."
      />

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.5fr_1fr]">
        <ContactForm />

        <aside className="space-y-8">
          <div>
            <h2 className="display text-2xl">Email</h2>
            <a
              href={`mailto:${contact.email}`}
              className={`mt-2 inline-block font-serif text-lg ${linkClass}`}
            >
              {contact.email}
            </a>
          </div>
          <div>
            <h2 className="display text-2xl">GitHub</h2>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 inline-block font-serif text-lg ${linkClass}`}
            >
              denzkie09 ↗
            </a>
          </div>
          <div>
            <h2 className="display text-2xl">Where I am</h2>
            <p className="mt-2 font-serif text-lg text-text/80">
              Cebu, Philippines (UTC+8)
            </p>
          </div>
                    <div>
            <h2 className="display text-2xl">Résumé</h2>
            <a
              href="/John-Denlie-Pahang-Resume.pdf"
              download
              className={`mt-2 inline-block font-serif text-lg ${linkClass}`}
            >
              Download PDF ↓
            </a>
          </div>
        </aside>
      </div>

      <div className="mt-16">
        <BookingWidget />
      </div>
    </section>
  );
}