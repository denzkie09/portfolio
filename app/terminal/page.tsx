import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Terminal from "@/components/Terminal";

export const metadata: Metadata = { title: "Terminal" };

export default function TerminalPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <PageHeader
        title="Terminal"
        intro="Type help to see what it can do. Tab completes commands, the arrow keys browse your history, and there's a snake game hidden in here."
      />
      <div className="mt-10">
        <Terminal />
      </div>
    </section>
  );
}