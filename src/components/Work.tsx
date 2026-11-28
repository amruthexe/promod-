"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import { aiVideos, featuredWork, works, type Work as WorkItem } from "@/data/portfolio";
import WorkTile from "./work/WorkTile";
import WorkLightbox from "./work/WorkLightbox";
import LiteYouTube from "./work/LiteYouTube";
import VerticalRail from "./work/VerticalRail";
import Reveal from "./ui/Reveal";
import { canAutoplayHeavyMedia, formatDuration, useInView, useNearViewport } from "./work/useInView";

function Featured({ work, onOpen, suspended }: { work: WorkItem; onOpen: () => void; suspended: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const near = useNearViewport(ref, "200px");
  const visible = useInView(ref, { threshold: 0.4 });
  const [ready, setReady] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const allowed = !nav.connection?.saveData && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAutoplay(allowed && (!work.heavy || canAutoplayHeavyMedia()));
  }, [work.heavy]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (visible && autoplay && !suspended) v.play().catch(() => {});
    else v.pause();
  }, [visible, autoplay, suspended, near]);

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-20">
      <Reveal className="md:col-span-5">
        <button
          ref={ref}
          type="button"
          onClick={onOpen}
          aria-label={`Play ${work.title} with sound, ${formatDuration(work.duration)}`}
          className="media group mx-auto block aspect-[9/16] w-full max-w-[440px] md:mx-0"
          style={{ borderRadius: 24 }}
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
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-out group-hover:scale-[1.02] ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </button>
      </Reveal>

      <Reveal delay={0.08} className="md:col-span-7">
        <p className="eyebrow mb-4">Featured</p>
        <h3 className="text-headline font-semibold text-ink">{work.title}</h3>
        <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-hairline pt-6">
          {[
            ["Format", "Vertical 9:16"],
            ["Runtime", formatDuration(work.duration)],
            ["Master", `${work.width}×${work.height}`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-caption text-ink-3">{k}</dt>
              <dd className="mt-1 text-footnote tabular-nums text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={onOpen} className="btn-primary mt-10">
          <Play size={14} className="fill-current" aria-hidden />
          Watch with sound
        </button>
      </Reveal>
    </div>
  );
}

function GroupHeader({ title, meta }: { title: string; meta: string }) {
  return (
    <Reveal className="mb-8 flex items-baseline justify-between gap-4 border-t border-hairline pt-6 md:mb-10">
      <h3 className="text-title font-semibold text-ink">{title}</h3>
      <span className="text-footnote text-ink-3">{meta}</span>
    </Reveal>
  );
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const vertical = useMemo(() => works.filter((w) => w.orientation === "vertical"), []);
  const landscape = useMemo(() => works.filter((w) => w.orientation === "landscape"), []);
  const playlist = useMemo(() => [featuredWork, ...vertical, ...landscape], [vertical, landscape]);
  const open = (w: WorkItem) => setOpenIndex(playlist.findIndex((p) => p.id === w.id));
  const close = useCallback(() => setOpenIndex(null), []);
  const suspended = openIndex !== null;

  return (
    <section id="work" aria-labelledby="work-title" className="py-28 md:py-44">
      <div className="page">
        <Reveal className="mb-20 grid gap-6 md:mb-28 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">Work</p>
            <h2 id="work-title" className="text-headline font-semibold text-ink">
              Selected work.
            </h2>
          </div>
          <p className="text-lead text-ink-2 md:col-span-5">
            {playlist.length} edits in vertical and widescreen. Select any piece to watch it with sound.
          </p>
        </Reveal>

        <Featured work={featuredWork} onOpen={() => setOpenIndex(0)} suspended={suspended} />

        <div id="vertical" className="mt-28 scroll-mt-24 md:mt-40">
          <GroupHeader title="Vertical" meta={`${vertical.length} edits · 9:16`} />
          <Reveal>
            <div className="md:hidden">
              <VerticalRail works={vertical} onOpen={open} suspended={suspended} />
            </div>
            <ul aria-label="Vertical edits" className="hidden gap-6 md:grid md:grid-cols-3 lg:grid-cols-5">
              {vertical.map((w) => (
                <li key={w.id}>
                  <WorkTile work={w} suspended={suspended} onOpen={() => open(w)} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 md:mt-32">
          <GroupHeader title="Widescreen" meta={`${landscape.length} edits · 16:9`} />
          <Reveal>
            <ul aria-label="Widescreen edits" className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
              {landscape.map((w, i) => (
                <li key={w.id} className={i === 0 ? "md:col-span-2" : ""}>
                  <WorkTile work={w} suspended={suspended} onOpen={() => open(w)} size={i === 0 ? "large" : "default"} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 md:mt-32">
          <GroupHeader title="AI video" meta="Hosted on YouTube" />
          <Reveal>
            <ul aria-label="AI video" className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-6">
              {aiVideos.map((v) => (
                <li key={v.youtubeId} className={v.orientation === "landscape" ? "col-span-2 md:col-span-6 md:self-center" : "md:col-span-3"}>
                  <LiteYouTube video={v} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <WorkLightbox works={playlist} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
    </section>
  );
}
