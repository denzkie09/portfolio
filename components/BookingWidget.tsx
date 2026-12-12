"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Cal = dynamic(() => import("@calcom/embed-react"), {
  ssr: false,
  loading: () => (
    <p className="p-6 font-mono text-sm text-muted">Loading calendar…</p>
  ),
});

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK;

export default function BookingWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Load the calendar only when the section is about to scroll into view
  useEffect(() => {
    if (!CAL_LINK) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-border bg-surface"
    >
      <div className="border-b border-border px-5 py-3">
        <p className="font-mono text-xs text-primary-light">
          {"// book a 15-minute chat //"}
        </p>
      </div>

      {!CAL_LINK ? (
        <div className="flex h-48 items-center justify-center px-6 text-center font-mono text-sm text-muted">
          Booking calendar coming soon. For now, send a message with the form
          above.
        </div>
      ) : visible ? (
        <div className="h-[620px] overflow-y-auto">
          <Cal
            calLink={CAL_LINK}
            style={{ width: "100%", height: "100%" }}
            config={{ layout: "month_view", theme: "dark" }}
          />
        </div>
      ) : (
        <div className="flex h-[620px] items-center justify-center font-mono text-sm text-muted">
          The calendar loads as you scroll here.
        </div>
      )}
    </div>
  );
}