"use client";

import { useEffect, useRef } from "react";
import styles from "./ParticleWordmark.module.css";

type Drop = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number; r: number; phase: number;
  energy: number; palette: number;
};

const COUNT = 196;
const LINK_DISTANCE = 26;
const PALETTE = [
  [255, 255, 255],
  [220, 220, 220],
  [170, 170, 170],
  [242, 242, 242],
  [130, 130, 130],
  [200, 200, 200],
];

export default function ParticleWordmark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    const canvasEl: HTMLCanvasElement = canvas;
    const context: CanvasRenderingContext2D = ctx;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let drops: Drop[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let inView = false;
    let running = false;
    let pointer: { x: number; y: number } | null = null;
    let touchReleaseTimer: number | undefined;

    function buildTargets(w: number, h: number) {
      const offscreen = document.createElement("canvas");
      offscreen.width = 720;
      offscreen.height = 540;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return [];

      offCtx.fillStyle = "#fff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.font = "400 350px Georgia, serif";
      offCtx.fillText("49", 360, 278);

      const pixels = offCtx.getImageData(0, 0, 720, 540).data;
      const points: { x: number; y: number }[] = [];
      for (let y = 0; y < 540; y += 2) {
        for (let x = 0; x < 720; x += 2) {
          if (pixels[(y * 720 + x) * 4 + 3] > 120) points.push({ x, y });
        }
      }
      if (!points.length) return [];

      const step = Math.max(1, Math.floor(points.length / COUNT));
      return Array.from({ length: COUNT }, (_, i) => {
        const point = points[(i * step + Math.floor(step / 2)) % points.length];
        return {
          x: ((point.x / 720) - 0.5) * w * 0.82 + w / 2,
          y: ((point.y / 540) - 0.5) * h * 0.82 + h / 2,
        };
      });
    }

    function draw(time: number) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const cellSize = LINK_DISTANCE;
      const cells = new Map<string, number[]>();

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!reduced) {
          const dx = d.tx - d.x;
          const dy = d.ty - d.y;
          d.vx += dx * 0.014;
          d.vy += dy * 0.014;

          if (pointer) {
            const px = d.x - pointer.x;
            const py = d.y - pointer.y;
            const distance = Math.hypot(px, py);
            if (distance < 96 && distance > 0.1) {
              const force = (1 - distance / 96) * 2.1;
              d.vx += (px / distance) * force;
              d.vy += (py / distance) * force;
              d.energy = Math.min(1, d.energy + 0.1);
            }
          }

          d.vx *= 0.92;
          d.vy *= 0.92;
          d.x += d.vx;
          d.y += d.vy;
          d.energy *= 0.955;
        }

        const wobble = reduced ? 0 : Math.sin(time * 0.0011 + d.phase) * 0.42;
        const base = PALETTE[d.palette];
        const hot = PALETTE[(d.palette + 1) % PALETTE.length];
        const mix = Math.min(1, d.energy * 1.8);
        const r = Math.round(base[0] + (hot[0] - base[0]) * mix);
        const g = Math.round(base[1] + (hot[1] - base[1]) * mix);
        const b = Math.round(base[2] + (hot[2] - base[2]) * mix);
        const alpha = 0.62 + d.energy * 0.35;

        context.beginPath();
        context.arc(d.x, d.y + wobble, d.r + d.energy * 1.25, 0, Math.PI * 2);
        context.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        context.shadowColor = `rgba(${r}, ${g}, ${b}, 0.65)`;
        context.shadowBlur = 7 + d.energy * 10;
        context.fill();
        context.shadowBlur = 0;

        const gx = Math.floor(d.x / cellSize);
        const gy = Math.floor(d.y / cellSize);
        const key = `${gx},${gy}`;
        const bucket = cells.get(key);
        if (bucket) bucket.push(i); else cells.set(key, [i]);
      }

      // Spatial buckets keep the fine particle connections light on mobile devices.
      context.lineWidth = 0.55;
      for (let i = 0; i < drops.length; i++) {
        const a = drops[i];
        const gx = Math.floor(a.x / cellSize);
        const gy = Math.floor(a.y / cellSize);
        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const bucket = cells.get(`${gx + ox},${gy + oy}`);
            if (!bucket) continue;
            for (const j of bucket) {
              if (j <= i) continue;
              const b = drops[j];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const distanceSq = dx * dx + dy * dy;
              if (distanceSq < LINK_DISTANCE * LINK_DISTANCE) {
                const alpha = (1 - Math.sqrt(distanceSq) / LINK_DISTANCE) * 0.16;
                context.beginPath();
                context.moveTo(a.x, a.y);
                context.lineTo(b.x, b.y);
                context.strokeStyle = `rgba(235, 235, 235, ${alpha})`;
                context.stroke();
              }
            }
          }
        }
      }

      if (running && !reduced) raf = requestAnimationFrame(draw);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function start() {
      if (running || reduced || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(draw);
    }

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasEl.width = Math.round(width * dpr);
      canvasEl.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targets = buildTargets(width, height);
      drops = targets.map((target, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.min(width, height) * (0.28 + Math.random() * 0.2);
        return {
          x: width / 2 + Math.cos(angle) * radius,
          y: height / 2 + Math.sin(angle) * radius,
          vx: 0, vy: 0, tx: target.x, ty: target.y,
          r: 0.9 + Math.random() * 1.35,
          phase: Math.random() * Math.PI * 2,
          energy: 0,
          palette: i % PALETTE.length,
        };
      });
      stop();
      if (reduced) draw(0); else start();
    }

    function updatePointer(event: PointerEvent) {
      const rect = canvasEl.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      if (touchReleaseTimer !== undefined) window.clearTimeout(touchReleaseTimer);
      updatePointer(event);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") {
        if (touchReleaseTimer !== undefined) window.clearTimeout(touchReleaseTimer);
        updatePointer(event);
        return;
      }
      updatePointer(event);
    }

    function onPointerUp(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      updatePointer(event);
      if (touchReleaseTimer !== undefined) window.clearTimeout(touchReleaseTimer);
      // Keep the touch point briefly after a tap so the particles visibly react.
      touchReleaseTimer = window.setTimeout(() => {
        pointer = null;
        touchReleaseTimer = undefined;
      }, 650);
    }

    function onPointerLeave(event: PointerEvent) {
      // Touch devices often fire pointerleave immediately after a tap. Let the
      // short release timer above control when the touch effect fades away.
      if (event.pointerType !== "touch") pointer = null;
    }
    function onVisibilityChange() { if (document.hidden) stop(); else start(); }
    function onMotionChange(event: MediaQueryListEvent) {
      reduced = event.matches;
      stop();
      if (reduced) draw(0); else start();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start(); else stop();
    }, { threshold: 0.05 });
    observer.observe(canvasEl);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvasEl);
    canvasEl.addEventListener("pointerdown", onPointerDown, { passive: true });
    canvasEl.addEventListener("pointermove", onPointerMove, { passive: true });
    canvasEl.addEventListener("pointerup", onPointerUp, { passive: true });
    canvasEl.addEventListener("pointercancel", onPointerUp, { passive: true });
    canvasEl.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    resize();

    return () => {
      stop();
      if (touchReleaseTimer !== undefined) window.clearTimeout(touchReleaseTimer);
      observer.disconnect();
      resizeObserver.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("pointercancel", onPointerUp);
      canvasEl.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <div className={styles.wrap} aria-hidden="true"><canvas ref={canvasRef} className={styles.canvas} /></div>;
}
