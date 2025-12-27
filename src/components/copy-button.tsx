"use client";

import { useState } from "react";

type CopyButtonProps = {
  text: string;
  label?: string;
  className?: string;
};

export function CopyButton({
  text,
  label = "Copy Master Prompt",
  className,
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function handleCopy() {
    try {
      if (typeof navigator === "undefined") return;
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }

  const labelText =
    status === "copied"
      ? "Copied!"
      : status === "error"
        ? "Copy failed"
        : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-w-48 items-center justify-center rounded-full border border-zinc-800/10 bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 dark:border-white/10 dark:bg-white dark:text-black dark:hover:bg-zinc-100 ${className ?? ""}`}
    >
      {labelText}
    </button>
  );
}
