"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import Image from "next/image";
import s from "./ring.module.css";

export type StageProps = { host: HTMLDivElement; onFail: () => void };
export function Ring() {
  const host = useRef<HTMLDivElement>(null);
  const [Stage, setStage] = useState<ComponentType<StageProps>>();
  const fail = useCallback(() => {
    setStage(undefined);
    host.current?.dispatchEvent(new Event("ring-fallback"));
  }, []);
  useEffect(() => {
    const node = host.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    let active = true,
      started = false;
    const poster = node.querySelector("img")!;
    let inView = false,
      decoded = false,
      armed = true;
    const hero = node.parentElement!;
    hero.dataset.preparing = "";
    let timeout = 0,
      deadline = 0;
    // Wait briefly for the visible artwork and type, never for below-fold assets.
    const photo = hero.querySelector<HTMLImageElement>("[data-hero-photo] img");
    // Warm up WebGL alongside the images. Import completion alone does not
    // mean the shaders have compiled or that a frame has been drawn.
    let finishScene: () => void;
    const scene = new Promise<void>((resolve) => {
      finishScene = resolve;
    });
    function sceneReady() {
      finishScene();
    }
    node.addEventListener("ring-frame", sceneReady);
    node.addEventListener("ring-fallback", sceneReady);
    const ready = Promise.race([
      Promise.allSettled([document.fonts.ready, photo?.decode(), poster.decode(), scene]),
      new Promise<void>((resolve) => {
        deadline = window.setTimeout(resolve, 6000);
      }),
    ]);
    function play() {
      if (
        !active ||
        !decoded ||
        !inView ||
        !armed ||
        document.hidden ||
        motion.matches
      )
        return;
      armed = false;
      const duration = node.dataset.sweep ? "2000" : "4000";
      node.dataset.sweep = String(performance.now());
      node.dataset.duration = duration;
      node.style.setProperty("--sweep-time", duration + "ms");
      node.dispatchEvent(new Event("sweep"));
      // The poster provides a lightweight sweep until the first GPU frame.
      if (node.dataset.live === undefined) {
        node
          .getAnimations({ subtree: true })
          .filter((a) => a instanceof CSSAnimation)
          .forEach((a) => {
            a.currentTime = 0;
            a.play();
          });
        const started = performance.now();
        function step() {
          if (!active || motion.matches || node.dataset.live !== undefined)
            return;
          const t = (performance.now() - started) / Number(duration);
          hero.dataset.step =
            t >= 1 ? "0" : t < 0.34 ? "1" : t < 0.66 ? "2" : "3";
          if (t < 1)
            timeout = window.setTimeout(
              step,
              Math.max(
                10,
                Number(duration) *
                  ((t < 0.34 ? 0.34 : t < 0.66 ? 0.66 : 1) - t),
              ),
            );
        }
        clearTimeout(timeout);
        step();
      }
    }
    function load() {
      if (started || !active) return;
      if (
        motion.matches ||
        device.connection?.saveData ||
        /2g/.test(device.connection?.effectiveType || "") ||
        (device.deviceMemory ?? 8) <= 4 ||
        (device.hardwareConcurrency || 8) < 4
      )
        return sceneReady();
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return sceneReady();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      started = true;
      import("./ring-scene")
        .then((mod) => {
          if (active && !motion.matches) setStage(() => mod.RingScene);
        })
        .catch(sceneReady);
    }
    function change() {
      if (motion.matches) {
        sceneReady();
        clearTimeout(timeout);
        delete node.dataset.sweep;
        delete hero.dataset.step;
        armed = true;
        setStage(undefined);
        started = false;
      } else if (inView) {
        load();
        play();
      }
    }
    function visibility() {
      if (document.hidden) armed = true;
      else play();
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) {
        armed = true;
        play();
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.5;
        if (entry.intersectionRatio < 0.2) armed = true;
        if (entry.isIntersecting) load();
        else sceneReady();
        play();
      },
      { threshold: [0, 0.2, 0.5] },
    );
    observer.observe(node);
    ready.then(() => {
      if (!active) return;
      clearTimeout(deadline);
      decoded = true;
      play();
      hero.dataset.ready = "";
      hero.dispatchEvent(new Event("hero-ready"));
    });
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pageshow", restore);
    motion.addEventListener("change", change);
    return () => {
      active = false;
      delete hero.dataset.preparing;
      clearTimeout(deadline);
      node.removeEventListener("ring-frame", sceneReady);
      node.removeEventListener("ring-fallback", sceneReady);
      observer.disconnect();
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pageshow", restore);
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
        preload
      />
      {Stage && host.current && <Stage host={host.current} onFail={fail} />}
    </div>
  );
}
