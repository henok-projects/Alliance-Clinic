"use client";
import { useEffect, useRef } from "react";
export function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function animate(now: number) {
          const progress = motion.matches
            ? 1
            : Math.min(1, Math.max(0, (now - start) / 900));
          el.textContent = String(
            Math.round(value * (1 - (1 - progress) ** 3)),
          );
          if (progress < 1) frame = requestAnimationFrame(animate);
        }
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value]);
  return (
    <strong>
      <span aria-hidden="true">
        <span ref={ref}>{value}</span>
        {suffix}
      </span>
      <span
        style={{
          position: "absolute",
          clipPath: "inset(50%)",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        {value}
        {suffix}
      </span>
    </strong>
  );
}
