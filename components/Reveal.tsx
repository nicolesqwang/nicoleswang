"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "./animations";

/** Fades and lifts its children 12px into place once, as they enter view. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.36, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}
