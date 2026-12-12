"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Cal = dynamic(() => import("@calcom/embed-react"), {
  ssr: false,
  loading: () => (
    <p className="p-6 font-mono text-sm text-muted">Loading calendar…</p>
  ),
});

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK;

export default function BookingWidget() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="border-b border-border px-5 py-3">
        <p className="font-mono text-xs text-primary-light">
          {"// book a 15-minute chat"}
        </p>
      </div>

      {!CAL_LINK ? (
        <div className="flex h-48 items-center justify-center px-6 text-center font-mono text-sm text-muted">
          Booking calendar coming soon. For now, send a message with the form
          above.
        </div>
      ) : loaded ? (
        <div className="h-[620px] overflow-y-auto">
          <Cal
            calLink={CAL_LINK}
            style={{ width: "100%", height: "100%" }}
            config={{ layout: "month_view", theme: "dark" }}
          />
        </div>
      ) : (
        <div className="flex h-48 flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="max-w-md text-sm text-muted">
            Pick a time that suits you. The calendar is provided by Cal.com and
            only loads when you ask for it.
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-lg bg-primary px-5 py-2 font-medium text-white transition hover:bg-primary-deep"
          >
            Show available times
          </button>
        </div>
      )}
    </div>
  );
}