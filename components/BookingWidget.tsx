"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Cal = dynamic(() => import("@calcom/embed-react"), {
  ssr: false,
  loading: () => <p className="p-6 text-muted">Loading calendar…</p>,
});

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK;

export default function BookingWidget() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="border border-border bg-surface">
      <div className="border-b border-border p-6">
        <h2 className="display text-3xl">Prefer to talk?</h2>
        <p className="mt-2 font-serif text-lg text-text/80">
          Book a 15-minute chat.
        </p>
      </div>

      {!CAL_LINK ? (
        <p className="p-6 font-serif text-muted">
          The booking calendar isn&apos;t set up yet. Please use the form above.
        </p>
      ) : loaded ? (
        <div className="h-[620px] overflow-y-auto">
          <Cal
            calLink={CAL_LINK}
            style={{ width: "100%", height: "100%" }}
            config={{ layout: "month_view", theme: "dark" }}
          />
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4 p-6">
          <p className="max-w-md font-serif text-muted">
            The calendar is provided by Cal.com, so it only loads when you ask
            for it.
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="bg-primary px-5 py-2 font-medium text-white transition hover:bg-primary-deep"
          >
            Show available times
          </button>
        </div>
      )}
    </div>
  );
}