"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/data/portfolio";
import Reveal from "./ui/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const rows = [
    { label: "Phone", value: profile.phone, href: profile.phoneHref },
    { label: "Instagram", value: profile.instagramHandle, href: profile.instagram, external: true },
    { label: "Based in", value: profile.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-surface-1 py-28 md:py-44">
      <div className="page">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h2 id="contact-title" className="max-w-[14ch] text-headline font-semibold text-ink">
            Have something worth telling?
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-14 md:mt-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-title font-semibold text-ink underline decoration-white/25 decoration-2 underline-offset-[10px] transition-colors duration-300 hover:decoration-white"
            >
              {profile.email}
            </a>
            <button type="button" onClick={copy} className="btn-secondary self-start sm:self-auto">
              {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              {copied ? "Copied" : "Copy email"}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-20 md:mt-28">
          <dl className="grid border-t border-hairline sm:grid-cols-3">
            {rows.map((r) => (
              <div key={r.label} className="border-b border-hairline py-6 sm:border-b-0 sm:pr-8">
                <dt className="text-footnote text-ink-3">{r.label}</dt>
                <dd className="mt-2 text-body text-ink">
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link">
                      <span>{r.value}</span>
                      {r.external && <ArrowUpRight size={14} aria-hidden />}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
