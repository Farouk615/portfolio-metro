"use client";
import { motion } from "motion/react";

/** Reveals children like a pod coming online: fades, un-blurs and settles in. */
export function Rollout({
  children, delay = 0, className, as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 26, scale: 0.97, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 140, damping: 20, delay }}
    >
      {children}
    </M>
  );
}
