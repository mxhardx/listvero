"use client";

import { FormEvent, useState } from "react";

const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

export function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  if (!endpoint) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) return;
    setStatus("loading");
    const form = e.currentTarget;
    const email = new FormData(form).get("email");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="luxury-panel rounded-3xl p-8 sm:p-10">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Stay current</p>
      <h2 className="font-display mt-2 text-2xl font-semibold text-foreground">Weekly repo digest</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        New open-source reviews for Windows domain teams—no spam.
      </p>
      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="min-w-0 flex-1 rounded-full border border-line bg-background px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-zinc-950 hover:bg-accent/90 disabled:opacity-60"
        >
          Subscribe
        </button>
      </form>
      {status === "done" ? <p className="mt-2 text-sm text-accent">Thanks—you&apos;re on the list.</p> : null}
      {status === "error" ? (
        <p className="mt-2 text-sm text-red-600">Something went wrong. Try again later.</p>
      ) : null}
    </section>
  );
}