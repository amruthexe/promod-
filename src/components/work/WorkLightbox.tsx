"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Work } from "@/data/portfolio";
import { formatDuration } from "./useInView";

interface WorkLightboxProps {
  works: Work[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** Full-screen player. One video with sound at a time. Esc closes; ← → step through the work. */
export default function WorkLightbox({ works, index, onClose, onNavigate }: WorkLightboxProps) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const open = index !== null;
  const work = open ? works[index] : null;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      returnFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const next = () => onNavigate((index + 1) % works.length);
    const prev = () => onNavigate((index - 1 + works.length) % works.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, video[controls]");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, works.length, onClose, onNavigate]);

  if (!mounted) return null;

  const control =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ink transition-colors duration-300 hover:bg-white/20";

  return createPortal(
    <AnimatePresence>
      {open && work && index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${work.title} — video player`}
          className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="page flex h-16 shrink-0 items-center justify-between gap-4 md:h-20">
            <div className="min-w-0">
              <p className="truncate text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{work.title}</p>
              <p className="font-mono text-caption tabular-nums text-ink-3">
                {work.orientation === "vertical" ? "9:16" : "16:9"} · {formatDuration(work.duration)} · {index + 1}/{works.length}
              </p>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close player" className={control}>
              <X size={18} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={onClose}>
            <motion.video
              key={work.src}
              src={work.src}
              controls
              autoPlay
              playsInline
              preload="auto"
              onClick={(e) => e.stopPropagation()}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-full max-w-full rounded-2xl bg-black"
              style={{ aspectRatio: `${work.width} / ${work.height}` }}
            />
          </div>

          <div className="flex h-20 shrink-0 items-center justify-center gap-3 md:h-24">
            <button type="button" onClick={() => onNavigate((index - 1 + works.length) % works.length)} aria-label="Previous video" className={control}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => onNavigate((index + 1) % works.length)} aria-label="Next video" className={control}>
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
