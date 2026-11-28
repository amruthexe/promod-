"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Work } from "@/data/portfolio";
import { formatDuration, useNearViewport } from "./useInView";

interface WorkTileProps {
  work: Work;
  onOpen: () => void;
  /** Pause previews while the player is open */
  suspended: boolean;
  /** Larger caption for hero-sized tiles */
  size?: "default" | "large";
}

/**
 * Lazy-loaded media tile. Shows the first frame as its poster, previews silently on hover
 * (fine pointers only, never with reduced motion), and opens the player on activation.
 */
export default function WorkTile({ work, onOpen, suspended, size = "default" }: WorkTileProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const near = useNearViewport(rootRef);
  const [ready, setReady] = useState(false);
  const [previewing, setPreviewing] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (previewing && !suspended) v.play().catch(() => {});
    else v.pause();
  }, [previewing, suspended]);

  const canPreview = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const aspect = work.orientation === "vertical" ? "aspect-[9/16]" : "aspect-video";

  return (
    <figure className="group">
      <button
        ref={rootRef}
        type="button"
        onClick={onOpen}
        onPointerEnter={() => canPreview() && setPreviewing(true)}
        onPointerLeave={() => setPreviewing(false)}
        aria-label={`Play ${work.title}, ${formatDuration(work.duration)}`}
        className={`media block w-full ${aspect}`}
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
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out group-hover:scale-[1.025] ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <span
          aria-hidden
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-[background-color,color,transform] duration-300 ease-apple group-hover:scale-105 group-hover:bg-white group-hover:text-black"
        >
          <Play size={14} className="ml-0.5 fill-current" />
        </span>
      </button>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3">
        <span className={`font-semibold tracking-[-0.02em] text-ink ${size === "large" ? "text-[1.1875rem]" : "text-[0.9375rem]"}`}>
          {work.title}
        </span>
        <span className="shrink-0 font-mono text-caption tabular-nums text-ink-3">{formatDuration(work.duration)}</span>
      </figcaption>
    </figure>
  );
}
