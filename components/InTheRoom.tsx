import Image from "next/image";

export default function InTheRoom() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="display text-4xl sm:text-5xl">In the room</h2>
      <p className="mt-4 max-w-xl font-serif text-lg text-text/80">
        Meetups and workshops around Cebu.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <figure className="md:col-span-7">
          <Image
            src="/images/linux-users-cebu-2025-08.webp"
            alt="Five people working and talking around a long table at Dragonfly Café"
            width={1600}
            height={1186}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="h-auto w-full border border-border"
          />
          <figcaption className="mt-2 text-xs text-muted">
            Linux Users of Cebu meetup at Dragonfly Café, August 9, 2025
          </figcaption>
        </figure>

        <figure className="md:col-span-5 md:mt-20">
          <Image
            src="/images/ethph-workshop-group-2025-07.webp"
            alt="Group selfie of workshop attendees in the iHub Innovation Hub room in Cebu"
            width={1600}
            height={1200}
            sizes="(min-width: 768px) 42vw, 100vw"
            className="h-auto w-full border border-border"
          />
          <figcaption className="mt-2 text-xs text-muted">
            ETH PH blockchain workshop at iHub Cebu, July 28, 2025
          </figcaption>
        </figure>
      </div>
    </section>
  );
}