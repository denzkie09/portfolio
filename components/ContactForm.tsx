"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

type Status = "idle" | "sending" | "sent" | "error";

const base =
  "w-full rounded-lg border bg-surface-2 px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const message = useWatch({ control, name: "message" });
  const length = message?.length ?? 0;

  const onSubmit = async (values: ContactValues) => {
    setStatus("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong.");
      }
      reset();
      setStatus("sent");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong."
      );
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-primary bg-surface p-8"
      >
        <p className="font-mono text-sm text-primary-light">message sent</p>
        <h2 className="mt-3 text-2xl font-bold">Thanks for reaching out.</h2>
        <p className="mt-2 text-muted">
          I&apos;ll read it and get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-border px-4 py-2 font-mono text-sm text-muted transition hover:border-primary hover:text-primary-light"
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border border-border bg-surface p-6 sm:p-8"
    >
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      <div>
        <label htmlFor="name" className="mb-2 block font-mono text-xs text-muted">
          Name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${base} ${errors.name ? "border-red-400" : "border-border"}`}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-mono text-xs text-muted">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${base} ${errors.email ? "border-red-400" : "border-border"}`}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs text-muted">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          placeholder="What would you like to talk about?"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${base} resize-y ${
            errors.message ? "border-red-400" : "border-border"
          }`}
          {...register("message")}
        />
        <div className="mt-1 flex justify-between gap-4 text-sm">
          {errors.message ? (
            <p id="message-error" role="alert" className="text-red-400">
              {errors.message.message}
            </p>
          ) : (
            <span />
          )}
          <span
            className={`font-mono text-xs ${
              length > 2000 ? "text-red-400" : "text-muted"
            }`}
          >
            {length}/2000
          </span>
        </div>
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-red-400">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-primary px-6 py-3 font-medium text-white shadow-lg shadow-primary/30 transition hover:bg-primary-deep disabled:cursor-not-allowed disabled:opacity-70"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="block"
          >
            {status === "sending"
              ? "Sending…"
              : status === "error"
              ? "Try again"
              : "Send message"}
          </motion.span>
        </AnimatePresence>
      </button>
    </form>
  );
}