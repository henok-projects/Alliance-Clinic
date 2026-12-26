"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import Image from "next/image";
import s from "./ring.module.css";

export type StageProps = { host: HTMLDivElement; onFail: () => void };
export function Ring() {
  const host = useRef<HTMLDivElement>(null);
  const [Stage, setStage] = useState<ComponentType<StageProps>>();
  useEffect(() => {
    const node = host.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    let active = true,
      started = false;
    function load() {
      if (
        started ||
        !active ||
        motion.matches ||
        device.connection?.saveData ||
        /2g/.test(device.connection?.effectiveType || "") ||
        (device.deviceMemory ?? 8) <= 4 ||
        (device.hardwareConcurrency || 8) < 4
      )
        return;
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      started = true;
      import("./ring-scene")
        .then((mod) => {
          if (active && !motion.matches) setStage(() => mod.RingScene);
        })
        .catch(() => {});
    }
    function change() {
      if (motion.matches) {
        setStage(undefined);
        started = false;
      } else load();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load();
    });
    const timer = setTimeout(() => observer.observe(node), 250);
    motion.addEventListener("change", change);
    return () => {
      active = false;
      observer.disconnect();
      clearTimeout(timer);
      motion.removeEventListener("change", change);
    };
  }, []);
  return (
    <div
      ref={host}
      aria-hidden="true"
      className={s.stage}
      data-alliance-ring=""
    >
      <Image
        src="/alliance/ring.webp"
        alt=""
        width={1200}
        height={1200}
        unoptimized
        loading="eager"
        fetchPriority="low"
      />
      {Stage && host.current && (
        <Stage host={host.current} onFail={() => setStage(undefined)} />
      )}
    </div>
  );
}
