"use client";

import { useCallback, useId, useState } from "react";

export function CodeBlock({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLPreElement> & { children?: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const labelId = useId();
  const codeText =
    typeof children === "object" &&
    children !== null &&
    "props" in (children as React.ReactElement) &&
    typeof (children as React.ReactElement<{ children?: string }>).props.children === "string"
      ? (children as React.ReactElement<{ children?: string }>).props.children
      : "";

  const onCopy = useCallback(async () => {
    if (!codeText) return;
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }, [codeText]);

  return (
    <div className="group relative my-4">
      <pre
        className={`overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-950 p-4 text-sm text-zinc-100 dark:border-zinc-700 ${className ?? ""}`}
        {...props}
      >
        {children}
      </pre>
      {codeText ? (
        <button
          type="button"
          onClick={onCopy}
          aria-labelledby={labelId}
          className="absolute right-2 top-2 rounded-md border border-zinc-600 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 opacity-0 transition group-hover:opacity-100 focus:opacity-100"
        >
          <span id={labelId} className="sr-only">
            Copy code to clipboard
          </span>
          {copied ? "Copied" : "Copy"}
        </button>
      ) : null}
    </div>
  );
}