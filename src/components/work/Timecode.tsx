"use client";

import { useEffect, useRef, type RefObject } from "react";

const FPS = 25;

export function toTimecode(t: number) {
  const total = Math.max(0, t);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = Math.floor(total % 60);
  const f = Math.floor((total % 1) * FPS);
  return [h, m, s, f].map((n) => String(n).padStart(2, "0")).join(":");
}

/** Running SMPTE-style readout of a video's playhead. Writes to the DOM directly — no re-renders. */
export function Timecode({ videoRef }: { videoRef: RefObject<HTMLVideoElement | null> }) {
  const out = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let raf = 0;
    const paint = () => {
      if (out.current) out.current.textContent = toTimecode(v.currentTime);
    };
    const loop = () => {
      paint();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      paint();
    };
    v.addEventListener("play", start);
    v.addEventListener("pause", stop);
    v.addEventListener("seeked", paint);
    if (!v.paused) start();
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("play", start);
      v.removeEventListener("pause", stop);
      v.removeEventListener("seeked", paint);
    };
  }, [videoRef]);

  return (
    <span ref={out} aria-hidden className="tabular-nums">
      00:00:00:00
    </span>
  );
}
