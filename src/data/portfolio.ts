// Every fact on the site comes from this file, and every fact here comes from
// resource/Sai Pramod Resume.pdf or the video files in resource/videos.

export const profile = {
  name: "Sai Pramod",
  shortName: "Pramod",
  title: "Lead Video Editor",
  disciplines: ["Lead Video Editor", "Content Creator", "AI Video & Creative"],
  city: "Hyderabad",
  location: "Hyderabad, Telangana, India",
  email: "chukkasaipramod@gmail.com",
  phone: "+91 70751 31596",
  phoneHref: "tel:+917075131596",
  instagram: "https://instagram.com/pramod.mov",
  instagramHandle: "@pramod.mov",
  resumeUrl: "/resume/Sai-Pramod-Resume.pdf",
  resumeFileName: "Sai-Pramod-Resume.pdf",
  summary:
    "Lead Video Editor and Content Creator focused on social, branded, marketing, promotional, and corporate content. Strong in visual storytelling and audience-focused editing, with Adobe Premiere Pro and After Effects as the primary workflow.",
  summaryMore:
    "Experienced in AI-assisted video production, AI video models, AI voice and speech workflows, motion design, sound, pacing, and finishing.",
};

export const facts = [
  { value: "3M+", label: "Views on storytelling content created independently" },
  { value: "4", label: "Editors led at Mreatives" },
  { value: "2024", label: "Editing professionally since" },
];

export interface ExperienceItem {
  role: string;
  company: string;
  place: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Lead Video Editor",
    company: "Mreatives",
    place: "Hyderabad",
    period: "Aug 2026 – Present",
    points: [
      "Lead a team of 4 editors, managing task allocation, creative direction, review cycles, and delivery.",
      "Edit branded, marketing, promotional, social media, and corporate video content for clients and campaigns.",
      "Integrate AI-generated video and visual assets using Higgsfield and knowledge of emerging AI video models.",
    ],
  },
  {
    role: "Video Editor",
    company: "Mreatives",
    place: "Hyderabad",
    period: "Jan 2026 – Aug 2026",
    points: [
      "Handled cutting, sequencing, pacing, sound design, color correction, transitions, motion graphics, and final delivery.",
      "Worked with creative teams to translate briefs and concepts into polished, platform-ready video content.",
    ],
  },
  {
    role: "Video Editor Intern",
    company: "Digital Genie",
    place: "Vijayawada",
    period: "Jul 2025 – Dec 2025",
    points: [
      "Edited promotional and social content across cutting, sequencing, subtitles, transitions, audio synchronization, and finishing.",
    ],
  },
  {
    role: "Freelance Video Editor",
    company: "Independent",
    place: "Remote",
    period: "2024 – 2025",
    points: ["Created reels, YouTube videos, cinematic edits, and promotional content for creators and small businesses."],
  },
];

export const tools = [
  { name: "Adobe Premiere Pro", level: "Advanced" },
  { name: "Adobe After Effects", level: "Intermediate" },
  { name: "DaVinci Resolve", level: "Basic – Intermediate" },
  { name: "Higgsfield", level: "AI video" },
  { name: "Blender", level: "Basic" },
  { name: "Adobe Photoshop", level: "Basic" },
];

export const capabilities = [
  { group: "Story & audio", items: ["Visual storytelling", "Content ideation", "Pacing", "Sound design", "AI voice & speech workflows"] },
  { group: "Motion & finishing", items: ["Motion graphics", "Compositing", "Transitions", "Color correction & finishing"] },
  { group: "AI video", items: ["AI video generation & integration", "Modern video models", "AI-assisted production"] },
  { group: "Leadership", items: ["Team management", "Creative review", "Production coordination", "Deadline management"] },
];

export const education = [
  { title: "B.Tech — Information Technology", place: "Bapatla Engineering College, Bapatla" },
  { title: "Diploma — Civil Engineering", place: "PSCMR College" },
  { title: "Tharun Speaks — Cohort 14", place: "Content creation, storytelling, communication & personal branding" },
];

// ---------------------------------------------------------------------------
// Video work — files in public/videos, copied from resource/videos.
// Titles come from the original filenames; dimensions and durations from the files.
// ---------------------------------------------------------------------------

export type WorkOrientation = "vertical" | "landscape";

export interface Work {
  id: string;
  title: string;
  src: string;
  orientation: WorkOrientation;
  width: number;
  height: number;
  /** seconds */
  duration: number;
  /** Frame (seconds) used as the still before playback. Defaults to 1s; skips black lead-ins. */
  posterAt?: number;
  /** Large file: never autoplay it on phones; it streams only when opened */
  heavy?: boolean;
}

export const heroReel: Work = {
  id: "grid-pattern-edit",
  title: "Grid Pattern Edit",
  src: "/videos/grid-pattern-edit.mp4",
  orientation: "landscape",
  width: 1276,
  height: 718,
  duration: 21.3,
};

// Shown instead of heroReel on portrait phones, so the hero is never a cropped widescreen frame
export const heroReelVertical: Work = {
  id: "clothing-brand",
  title: "Clothing Brand",
  src: "/videos/clothing-brand.mp4",
  orientation: "vertical",
  width: 720,
  height: 1280,
  duration: 18.8,
};

export const featuredWork: Work = {
  id: "dino-player-reveal",
  title: "Dino Player Reveal",
  src: "/videos/dino-player-reveal.mp4",
  orientation: "vertical",
  width: 720,
  height: 1280,
  duration: 22.7,
  posterAt: 4,
};

export const works: Work[] = [
  { id: "clothing-storytelling", title: "Clothing Storytelling", src: "/videos/clothing-storytelling.mp4", orientation: "vertical", width: 720, height: 1280, duration: 60.3 },
  { id: "real-estate", title: "Real Estate", src: "/videos/real-estate.mp4", orientation: "vertical", width: 720, height: 1280, duration: 51.8 },
  { id: "vantara-edit", title: "Vantara Edit", src: "/videos/vantara-edit.mp4", orientation: "vertical", width: 1072, height: 1928, duration: 35.8, heavy: true },
  { id: "hiring-video", title: "Hiring Video", src: "/videos/hiring-video.mp4", orientation: "vertical", width: 720, height: 1280, duration: 26.3 },
  { id: "clothing-brand", title: "Clothing Brand", src: "/videos/clothing-brand.mp4", orientation: "vertical", width: 720, height: 1280, duration: 18.8 },
  { id: "hs-2", title: "HS — Part 2", src: "/videos/hs-2.mp4", orientation: "landscape", width: 1276, height: 718, duration: 22.9 },
  { id: "hs-1", title: "HS — Part 1", src: "/videos/hs-1.mp4", orientation: "landscape", width: 1276, height: 718, duration: 15.9 },
  heroReel,
];

// AI video work already on the site, hosted on YouTube. Loaded only on request.
export interface AIVideo {
  youtubeId: string;
  title: string;
  orientation: WorkOrientation;
}

export const aiVideos: AIVideo[] = [
  { youtubeId: "cf-IxJTJOUg", title: "AI Long-form", orientation: "landscape" },
  { youtubeId: "ii2f0Rf38lM", title: "AI Short — 1", orientation: "vertical" },
  { youtubeId: "fdoekr4m7ag", title: "AI Short — 2", orientation: "vertical" },
];
