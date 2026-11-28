"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const spring = { type: "spring" as const, stiffness: 420, damping: 36 };

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${profile.name}, back to top`}
      className="group flex items-center gap-2.5 rounded-full py-2 pl-1 pr-2"
    >
      {/* The record light: the site's one red signal */}
      <span aria-hidden className="relative flex h-2.5 w-2.5 items-center justify-center">
        <span className="absolute h-2.5 w-2.5 rounded-full bg-rec/30 blur-[3px]" />
        <span className="relative h-2 w-2 rounded-full bg-rec" />
      </span>
      <span className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-ink">{profile.name}</span>
      <span aria-hidden className="hidden h-3.5 w-px bg-white/15 lg:block" />
      <span className="hidden text-[0.8125rem] tracking-[-0.01em] text-ink-3 lg:block">Professional Video Editor</span>
    </a>
  );
}

export default function Navbar() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Firm up the glass once the page moves
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Mobile menu: Esc closes, closes at desktop width, click outside closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const highlight = hovered ?? active;
  const glass = scrolled || open ? "bg-[#161617]/75 ring-white/[0.12] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)]" : "bg-black/25 ring-white/[0.08]";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div ref={menuRef} className="pointer-events-auto mx-auto w-full max-w-[64rem]">
        <div
          className={`overflow-hidden ring-1 ring-inset backdrop-blur-2xl backdrop-saturate-[1.8] transition-[background-color,box-shadow,border-radius] duration-500 ease-out ${glass}`}
          style={{ borderRadius: open ? 26 : 999 }}
        >
          <nav aria-label="Primary" className="flex h-14 items-center justify-between pl-3 pr-2">
            <Wordmark onClick={() => setOpen(false)} />

            {/* Desktop links */}
            <ul className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
              {links.map((l) => {
                const isActive = active === l.id;
                return (
                  <li key={l.id} className="relative">
                    <a
                      href={`#${l.id}`}
                      onMouseEnter={() => setHovered(l.id)}
                      onFocus={() => setHovered(l.id)}
                      onBlur={() => setHovered(null)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative z-10 block rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                        isActive || hovered === l.id ? "text-ink" : "text-ink-2"
                      }`}
                    >
                      {l.label}
                    </a>
                    {highlight === l.id && (
                      <motion.span
                        layoutId="nav-highlight"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 rounded-full bg-white/[0.09]"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="hidden h-10 items-center gap-1 rounded-full bg-ink pl-4 pr-3.5 text-[0.8125rem] font-semibold tracking-[-0.01em] text-black transition-colors duration-300 hover:bg-white md:inline-flex"
              >
                Résumé
                <ArrowUpRight size={14} strokeWidth={2.25} aria-hidden />
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>

              {/* Mobile toggle */}
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10 md:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                <span aria-hidden className="relative block h-2.5 w-[18px]">
                  <span
                    className={`absolute left-0 h-[1.5px] w-full rounded-full bg-ink transition-all duration-300 ease-apple ${
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-[1.5px] w-full rounded-full bg-ink transition-all duration-300 ease-apple ${
                      open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-full -translate-y-full"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>

          {/* Mobile menu: the capsule opens into a card */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="mobile-menu"
                key="menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden"
              >
                <ul className="px-5 pb-2 pt-1">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.id}
                      initial={{ opacity: 0, y: reduce ? 0 : -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: reduce ? 0 : 0.04 * i + 0.05 }}
                      className="border-b border-white/[0.08] last:border-0"
                    >
                      <a
                        href={`#${l.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === l.id ? "true" : undefined}
                        className="flex items-center justify-between py-3.5 text-[1.375rem] font-semibold tracking-[-0.03em] text-ink"
                      >
                        {l.label}
                        {active === l.id && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-rec" />}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="px-3 pb-3">
                  <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn-primary w-full">
                    View Résumé
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only"> (PDF, opens in a new tab)</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
