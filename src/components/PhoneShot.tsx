"use client";
import Image from "next/image";
import { motion } from "motion/react";

/** An app screenshot in a simple phone frame that settles in and straightens on hover. */
export function PhoneShot({ src, width, height, alt }: { src: string; width: number; height: number; alt: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: 2 }}
      whileHover={{ rotate: 0, y: -4 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 15 }}
      className="mx-auto w-[220px] rounded-[2.2rem] bg-ink p-2 shadow-[0_30px_60px_-28px_rgba(29,27,34,0.7)] sm:w-[240px]"
    >
      <div className="overflow-hidden rounded-[1.7rem]">
        <Image src={src} width={width} height={height} alt={alt} className="h-auto w-full" sizes="240px" />
      </div>
    </motion.div>
  );
}
