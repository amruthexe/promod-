"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Work } from "@/data/portfolio";
import { formatDuration, useInView, useNearViewport } from "./useInView";

interface RailCardProps {
  work: Work;
  active: boolean;
  playing: boolean;
  onOpen: () => void;
  onSelect: () => void;
}

function RailCard({ work, active, playing, onOpen, onSelect }: RailCardProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const near = useNearViewport(ref, "50% 100%");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, near]);

  return (
    <button
      ref={ref}
      type="button"
      // A tap on a side card brings it to centre; a tap on the centre card plays it with sound
      onClick={active ? onOpen : onSelect}
      aria-label={active ? `Play ${work.title} with sound, ${formatDuration(work.duration)}` : `Show ${work.title}`}
      className={`media relative block aspect-[9/16] w-full transition-[transform,opacity] duration-500 ease-out ${
        active ? "scale-100 opacity-100" : "scale-[0.9] opacity-50"
      }`}
      style={{ borderRadius: 22 }}
    >
      <div aria-hidden className={`absolute inset-0 shimmer transition-opacity duration-700 ${ready ? "opacity-0" : ""}`} />
      {near && (
        <video
          ref={videoRef}
          src={`${work.src}#t=${work.posterAt ?? 1}`}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden
          onLoadedData={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {/* Caption on the picture, the way the edits are watched on a phone */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
      <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 font-mono text-caption tabular-nums text-white backdrop-blur-md">
        {formatDuration(work.duration)}
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left">
        <span className="text-[1.0625rem] font-semibold leading-tight tracking-[-0.02em] text-white">{work.title}</span>
        <span
          aria-hidden
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-[opacity,transform] duration-500 ${
            active ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          <Play size={14} className="ml-0.5 fill-black" />
        </span>
      </span>
    </button>
  );
}

/** Mobile carousel for vertical edits: centred, peeking, one silent preview at a time. */
export default function VerticalRail({
  works,
  onOpen,
  suspended,
}: {
  works: Work[];
  onOpen: (w: Work) => void;
  suspended: boolean;
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(false);
  const inView = useInView(scrollerRef, { threshold: 0.5 });

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && !nav.connection?.saveData);
  }, []);

  // Track the card nearest the centre
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      const centre = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const c = child as HTMLElement;
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - centre);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const el = scrollerRef.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, []);

  return (
    <div>
      <ul
        ref={scrollerRef}
        aria-label="Vertical edits"
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-2"
        // Side padding lets the first and last cards sit in the centre
        style={{ paddingInline: "calc((100vw - min(76vw, 340px)) / 2)" }}
      >
        {works.map((w, i) => (
          <li key={w.id} className="w-[76vw] max-w-[340px] shrink-0 snap-center snap-always">
            <RailCard
              work={w}
              active={i === active}
              playing={i === active && inView && motionOk && !suspended && !w.heavy}
              onOpen={() => onOpen(w)}
              onSelect={() => goTo(i)}
            />
          </li>
        ))}
      </ul>

      {/* Position */}
      <div className="mt-3 flex items-center justify-center gap-1" role="group" aria-label="Choose an edit">
        {works.map((w, i) => (
          <button
            key={w.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${w.title}${i === active ? " (current)" : ""}`}
            aria-current={i === active ? "true" : undefined}
            className="flex h-11 items-center justify-center px-1.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-500 ease-out ${
                i === active ? "w-6 bg-ink" : "w-1.5 bg-white/30"
              }`}
            />
          </button>
        ))}
      </div>
      <p className="text-center text-footnote text-ink-3">Tap to watch with sound</p>
    </div>
  );
}
