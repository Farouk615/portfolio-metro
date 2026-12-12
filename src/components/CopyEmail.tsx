"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  return (
    <div className="mt-3 flex flex-wrap items-center gap-4">
      <a href={`mailto:${email}`} className="break-all font-display text-2xl font-bold underline decoration-amber decoration-2 underline-offset-8 sm:text-4xl">{email}</a>
      <button onClick={copy} className="relative rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-95">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "y" : "n"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="block">
            {copied ? "Copied ✓" : "Copy"}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
