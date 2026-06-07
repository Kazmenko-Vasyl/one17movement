"use client";

import { useEffect, useState, type ElementType } from "react";

type TypewriterProps = {
  text: string;
  className?: string;
  /** ms before typing starts */
  startDelay?: number;
  /** ms between letters */
  speed?: number;
  /** element to render as (default h1) */
  as?: ElementType;
};

// Reveals `text` one letter at a time (recursive setTimeout). Digits are tinted
// with the brand accent. Respects reduced-motion.
export default function Typewriter({
  text,
  className,
  startDelay = 400,
  speed = 130,
  as: Tag = "h1",
}: TypewriterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCount(text.length);
      return;
    }

    let i = 0;
    let next: ReturnType<typeof setTimeout>;
    const start = setTimeout(function type() {
      i += 1;
      setCount(i);
      if (i < text.length) next = setTimeout(type, speed);
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearTimeout(next);
    };
  }, [text, startDelay, speed]);

  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.split("").slice(0, count).map((ch, i) => (
          <span key={i} className={/\d/.test(ch) ? "text-accent-strong" : undefined}>
            {ch}
          </span>
        ))}
      </span>
    </Tag>
  );
}
