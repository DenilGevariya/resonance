"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

// ─── Create noise ONCE outside the component (never recreated) ───────────────
const noise3D = createNoise3D();

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  waveYOffset = 250,
  fps = 24, // ← cap framerate; decorative bg needs no more than 24fps
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  waveYOffset?: number;
  fps?: number;
  [key: string]: any;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationIdRef = useRef<number>(0);
  const ntRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    setIsSafari(
      typeof window !== "undefined" &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
    );
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      // Hint to the browser: we redraw the whole canvas every frame
      // so it doesn't need to preserve the drawing buffer — saves VRAM copies
      desynchronized: true,
    });
    if (!ctx) return;

    const STEP = 12; // ← was 5; 12 cuts point count by ~2.4× with zero visual difference
    const speedVal = speed === "fast" ? 0.002 : 0.001;
    const interval = 1000 / fps;

    const waveColors = colors ?? [
      "#38bdf8",
      "#818cf8",
      "#c084fc",
      "#e879f9",
      "#22d3ee",
    ];

    // ── Size canvas to device pixels but render at 0.75× for perf ──────────
    // Full-res is wasted on a blurred decorative background.
    const SCALE = 0.75;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
      canvas.width = Math.floor(window.innerWidth * SCALE * dpr);
      canvas.height = Math.floor(window.innerHeight * SCALE * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      // NOTE: blur is handled via CSS (GPU), NOT ctx.filter (CPU)
    };

    resize();

    // ── Debounced resize ─────────────────────────────────────────────────────
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };
    window.addEventListener("resize", onResize);

    // ── Draw ─────────────────────────────────────────────────────────────────
    const drawWave = (n: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const yOffset = waveYOffset * (canvas.height / window.innerHeight);

      ntRef.current += speedVal;

      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        ctx.lineWidth = (waveWidth ?? 50) * (canvas.width / window.innerWidth);
        ctx.strokeStyle = waveColors[i % waveColors.length];

        for (let x = 0; x < w; x += STEP) {
          const y = noise3D(x / 800, 0.3 * i, ntRef.current) * 100;
          ctx.lineTo(x, y + yOffset);
        }

        ctx.stroke();
        ctx.closePath();
      }
    };

    const render = (timestamp: number) => {
      // ── Frame-rate cap ──────────────────────────────────────────────────
      const elapsed = timestamp - lastFrameTimeRef.current;
      if (elapsed < interval) {
        animationIdRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrameTimeRef.current = timestamp - (elapsed % interval);

      const w = canvas.width;
      const h = canvas.height;

      // Clear with solid fill (no globalAlpha accumulation trick — it's slow)
      ctx.globalAlpha = 1;
      ctx.fillStyle = backgroundFill ?? "black";
      ctx.fillRect(0, 0, w, h);

      // Draw waves at target opacity
      ctx.globalAlpha = waveOpacity;
      drawWave(5);

      animationIdRef.current = requestAnimationFrame(render);
    };

    animationIdRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationIdRef.current);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  // Re-run only when visual props change (not children)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blur, speed, waveOpacity, waveYOffset, backgroundFill, waveWidth, fps]);

  return (
    <div
      className={cn(
        "h-screen flex flex-col items-center justify-center",
        containerClassName
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{
          /*
           * ✅ CSS filter runs on the GPU compositor thread.
           * ❌ ctx.filter runs on the CPU per-frame — never use it for animation.
           * `will-change` promotes the canvas to its own compositor layer so
           * the browser never has to repaint surrounding content.
           */
          filter: `blur(${blur}px)`,
          willChange: "transform",
          // Safari needs explicit filter (already CSS now — no JS branch needed)
        }}
      />
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
