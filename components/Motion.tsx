"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { figureHtml } from "@/components/Figure";

/** Shared timing: quick ease-out, never longer than 350ms. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fades a block up a few pixels the first time it scrolls into view.
 * With reduced motion it renders in place with no animation.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.32, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/** A number that counts to its new value in 250ms instead of jumping. */
export function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(value);
  // Rendered once; later updates are written straight to the node so React
  // never flashes the final value ahead of the count.
  const [initial] = useState(() => format(Math.round(value)));

  useEffect(() => {
    if (reduce) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, { duration: 0.25, ease: EASE });
    return () => controls.stop();
  }, [value, reduce, motionValue]);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (ref.current) ref.current.innerHTML = figureHtml(format(Math.round(latest)));
  });

  return (
    <span
      ref={ref}
      className={`tnum ${className ?? ""}`}
      // Our own formatted number; figureHtml escapes everything else.
      dangerouslySetInnerHTML={{ __html: figureHtml(initial) }}
    />
  );
}
