"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

function subscribeConsent(onChange: () => void) {
  window.addEventListener("listvero-consent-change", onChange);
  return () => window.removeEventListener("listvero-consent-change", onChange);
}

function getConsent() {
  return localStorage.getItem("listvero-cookie-consent");
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const visible = Boolean(gaId) && !consent;

  function accept() {
    localStorage.setItem("listvero-cookie-consent", "accepted");
    window.dispatchEvent(new Event("listvero-consent-change"));
    window.dispatchEvent(new Event("listvero-consent-accepted"));
  }

  function decline() {
    localStorage.setItem("listvero-cookie-consent", "declined");
    window.dispatchEvent(new Event("listvero-consent-change"));
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
    >
      <p className="text-sm text-zinc-700 dark:text-zinc-300">
        We use optional analytics cookies to understand which reviews help sysadmins most.{" "}
        <Link href="/privacy" className="underline">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={accept}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={decline}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-600"
        >
          Decline
        </button>
      </div>
    </div>
  );
}