"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { AIVideo } from "@/data/portfolio";

/** YouTube facade: a static thumbnail until clicked, so no third-party player loads with the page. */
export default function LiteYouTube({ video }: { video: AIVideo }) {
  const [active, setActive] = useState(false);
  const vertical = video.orientation === "vertical";
  const thumb = `https://i.ytimg.com/vi/${video.youtubeId}/${vertical ? "oardefault" : "hqdefault"}.jpg`;

  return (
    <figure className="group">
      <div className={`media ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            aria-label={`Play ${video.title} (loads YouTube)`}
            className="absolute inset-0 h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              loading="lazy"
              decoding="async"
              onError={(e) => {
                // Shorts may not have the portrait thumbnail; fall back to the standard one
                const img = e.currentTarget;
                if (!img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
              }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
            />
            <span
              aria-hidden
              className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-black"
            >
              <Play size={14} className="ml-0.5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[0.9375rem] font-semibold tracking-[-0.02em] text-ink">{video.title}</figcaption>
    </figure>
  );
}
