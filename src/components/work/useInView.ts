"use client";

import { useEffect, useState, type RefObject } from "react";

/** Tracks whether an element intersects the viewport (optionally expanded by rootMargin). */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = "0px", threshold = 0 }: { rootMargin?: string; threshold?: number } = {}
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin, threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return inView;
}

/** True once the element has come near the viewport; never flips back. Used for lazy media. */
export function useNearViewport<T extends Element>(ref: RefObject<T | null>, rootMargin = "300px") {
  const near = useInView(ref, { rootMargin });
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (near) setSeen(true);
  }, [near]);
  return seen;
}

export function formatDuration(seconds: number) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Respect data-saver connections and small screens when deciding to autoplay heavy media. */
export function canAutoplayHeavyMedia() {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  return window.matchMedia("(min-width: 768px)").matches;
}
