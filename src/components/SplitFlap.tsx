"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789→–-+%";

/** Text that shuffles through letters like an old station departures board, then settles. */
export function SplitFlap({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const total = 14 + text.length;
    let iv: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      iv = setInterval(() => {
        frame++;
        setShown(text.split("").map((c, i) =>
          c === " " || frame > 6 + i ? c : CHARS[Math.floor(Math.random() * CHARS.length)]).join(""));
        if (frame >= total) { clearInterval(iv); setShown(text); }
      }, 40);
    }, delay * 1000);
    return () => { clearTimeout(start); if (iv) clearInterval(iv); };
  }, [inView, reduce, text, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}
