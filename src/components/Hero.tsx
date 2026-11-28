"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { heroReel, heroReelVertical, profile, type Work } from "@/data/portfolio";
import { Timecode } from "./work/Timecode";

const IDLE_MS = 5000;

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reel, setReel] = useState<Work | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  // After a few quiet seconds the copy steps aside so the reel plays clean
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  // As the hero scrolls away, the copy lifts and the picture dims — nothing else moves
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.6]);

  // Choose the cut for the screen: vertical on portrait phones, widescreen elsewhere.
  // Done on the client so the video never starts loading before React is listening.
  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 4/5)");
    const pick = () => setReel(mq.matches ? heroReelVertical : heroReel);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  // Load the chosen reel imperatively: muted must be set as a property before play() for autoplay
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !reel) return;
    setReady(false);
    v.muted = true;
    v.defaultMuted = true;
    v.src = reel.src;
    v.load();
    const markReady = () => setReady(true);
    v.addEventListener("loadeddata", markReady);
    if (v.readyState >= 2) markReady();
    return () => v.removeEventListener("loadeddata", markReady);
  }, [reel]);

  // Play only while on screen; respect reduced motion and the visitor's own pause
  useEffect(() => {
    const v = videoRef.current;
    const el = sectionRef.current;
    if (!v || !el || !reel) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduce && !userPaused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reel, reduce, userPaused]);

  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => {
      // Never hide while a keyboard user is on a control in the hero
      const el = document.activeElement as HTMLElement | null;
      if (el && sectionRef.current?.contains(el) && el.matches(":focus-visible")) return;
      setIdle(true);
    }, IDLE_MS);
  }, []);

  useEffect(() => {
    wake();
    const onScroll = () => {
      if (window.scrollY < window.innerHeight) wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(idleTimer.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, [wake]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerMove={(e) => {
        // Only the region where the copy lives brings it back; the rest of the frame is for watching
        const r = e.currentTarget.getBoundingClientRect();
        if (e.pointerType === "mouse" && e.clientY > r.top + r.height * 0.4 && e.clientX < r.left + r.width * 0.65) wake();
      }}
      onPointerDown={wake}
      onFocus={wake}
      onKeyDown={wake}
      className="relative isolate flex h-[100svh] min-h-[620px] max-h-[1100px] flex-col justify-end overflow-hidden bg-black"
    >
      {/* Picture */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={`h-full w-full object-cover transition-opacity duration-[1400ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* Legibility: a deep floor for the type, a light ceiling for the nav. Lifts when the copy steps aside. */}
        <div
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${idle ? "opacity-40" : "opacity-100"}`}
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.78) 32%, rgba(0,0,0,0.4) 62%, rgba(0,0,0,0.12) 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
        <motion.div className="absolute inset-0 bg-black" style={{ opacity: reduce ? 0 : dim }} />
      </div>

      {/* Copy */}
      <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }} className="page pb-28 md:pb-16">
        <div
          className={`transition-[opacity,transform,filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            idle ? "pointer-events-none translate-y-3 opacity-0 blur-[2px]" : "opacity-100"
          }`}
        >
        <p className="rise mb-5 text-footnote font-semibold text-white/75 md:text-body" style={{ animationDelay: "0.1s" }}>
          {profile.title} · {profile.city}
        </p>
        <h1 id="hero-title" className="rise max-w-[11ch] text-display font-semibold text-white" style={{ animationDelay: "0.18s" }}>
          Edits that tell the story.
        </h1>

        <div className="rise mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between" style={{ animationDelay: "0.3s" }}>
          <div>
            <p className="max-w-[32rem] text-lead text-white/80">
              Branded, marketing, promotional, social, and corporate video — cut, paced, sound-designed, and finished.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn-primary">
                Watch the work
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="btn text-white ring-1 ring-inset ring-white/35 backdrop-blur-md hover:bg-white/10 hover:ring-white/60"
              >
                View Résumé
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </div>
          </div>

        </div>
        </div>
      </motion.div>

      {/* Slate stays on screen so the reel can always be paused */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="page flex justify-start pb-8 md:justify-end md:pb-16">
          <div className="pointer-events-auto flex items-center gap-3">
            <div className="flex items-center gap-2.5 font-mono text-caption text-white/85">
              <span aria-hidden className={`h-2 w-2 rounded-full transition-colors ${playing ? "bg-rec" : "bg-white/40"}`} />
              <Timecode videoRef={videoRef} />
              {reel && <span className="hidden text-white/55 lg:inline">· {reel.title}</span>}
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause background reel" : "Play background reel"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/20 backdrop-blur-md transition-colors duration-300 hover:bg-white/20"
            >
              {playing ? <Pause size={15} className="fill-white" /> : <Play size={15} className="ml-0.5 fill-white" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
