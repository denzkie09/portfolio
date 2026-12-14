"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border bg-surface px-4 py-3 text-base text-text outline-none transition placeholder:text-muted focus:border-primary-light";
const labelClass = "mb-2 block text-sm text-muted";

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
      <div className="border-l-2 border-primary-light pl-6">
        <h2 className="display text-4xl">Message sent.</h2>
        <p className="mt-3 font-serif text-lg text-text/80">
          Thanks for reaching out. I&apos;ll read it and reply by email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border-b border-border pb-0.5 text-muted transition-colors hover:border-primary-light hover:text-text"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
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
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${field} ${errors.name ? "border-red-400" : "border-border"}`}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${field} ${errors.email ? "border-red-400" : "border-border"}`}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          rows={7}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y ${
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
          <span className={length > 2000 ? "text-red-400" : "text-muted"}>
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
        className="bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-deep disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending"
          ? "Sending…"
          : status === "error"
          ? "Try again"
          : "Send message"}
      </button>
    </form>
  );
}