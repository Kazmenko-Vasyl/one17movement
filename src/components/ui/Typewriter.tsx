"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  text: string;
  className?: string;
  /** ms before typing starts */
  startDelay?: number;
  /** ms between letters */
  speed?: number;
};

// Reveals `text` one letter at a time (recursive setTimeout), with a blinking
// caret. Digits are tinted with the brand accent. Respects reduced-motion.
export default function Typewriter({
  text,
  className,
  startDelay = 400,
  speed = 130,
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

  const done = count >= text.length;

  return (
    <h1 className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.split("").slice(0, count).map((ch, i) => (
          <span key={i} className={/\d/.test(ch) ? "text-accent-strong" : undefined}>
            {ch}
          </span>
        ))}
      </span>
      <span
        aria-hidden="true"
        className={`type-caret ${done ? "type-caret--done" : ""}`}
      />
    </h1>
  );
}
