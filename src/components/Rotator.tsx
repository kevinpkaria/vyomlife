"use client";

import { useEffect, useRef } from "react";

export default function Rotator({ words }: { words: string[] }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const idx = useRef(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.children) as HTMLElement[];

    items.forEach((el, i) => {
      el.style.position = i === 0 ? "relative" : "absolute";
      el.style.top = "0";
      el.style.left = "0";
      el.style.right = "0";
      if (i !== 0) {
        el.style.transform = "translateY(110%)";
        el.style.opacity = "0";
      }
    });

    const step = () => {
      items.forEach((el, i) => {
        if (i === idx.current) {
          el.style.transform = "translateY(0)";
          el.style.opacity = "1";
        } else {
          el.style.transform = "translateY(-110%)";
          el.style.opacity = "0";
        }
      });
      idx.current = (idx.current + 1) % items.length;
    };

    const interval = setInterval(step, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <span ref={ref} className="rotator" aria-hidden="true">
      {words.map((w) => (
        <span key={w}>{w}</span>
      ))}
    </span>
  );
}
