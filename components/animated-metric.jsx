"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedMetric({ value, suffix = "", display }) {
  const elementRef = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || display || started) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.55 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [display, started]);

  useEffect(() => {
    if (!started || display) return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setCount(value);
      return undefined;
    }
    const duration = 1150;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [display, started, value]);

  return <span ref={elementRef}>{display || `${count}${suffix}`}</span>;
}
