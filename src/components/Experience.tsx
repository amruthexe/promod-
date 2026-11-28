import { ArrowUpRight, Download } from "lucide-react";
import { education, experience, profile } from "@/data/portfolio";
import Reveal from "./ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-28 md:py-44">
      <div className="page">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">Experience</p>
            <h2 id="experience-title" className="text-headline font-semibold text-ink">
              From freelance to lead.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn-primary">
              View Résumé
              <ArrowUpRight size={15} aria-hidden />
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn-secondary">
              <Download size={15} aria-hidden />
              Download PDF
            </a>
          </div>
        </Reveal>

        <ol className="mt-16 border-t border-hairline md:mt-24">
          {experience.map((item) => (
            <li key={`${item.role}-${item.period}`}>
              <Reveal className="grid gap-4 border-b border-hairline py-10 md:grid-cols-12 md:gap-12 md:py-12">
                <p className="text-footnote tabular-nums text-ink-3 md:col-span-3 md:pt-1.5">{item.period}</p>
                <div className="md:col-span-4">
                  <h3 className="text-title font-semibold text-ink">{item.role}</h3>
                  <p className="mt-2 text-body text-ink-2">
                    {item.company} · {item.place}
                  </p>
                </div>
                <ul className="space-y-3 md:col-span-5 md:pt-1">
                  {item.points.map((p) => (
                    <li key={p} className="text-body text-ink-2">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-10 md:mt-32 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <h3 className="text-title font-semibold text-ink">Education</h3>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-8">
            <ul className="border-t border-hairline">
              {education.map((e) => (
                <li key={e.title} className="border-b border-hairline py-5">
                  <p className="text-body font-medium text-ink">{e.title}</p>
                  <p className="mt-1 text-footnote text-ink-3">{e.place}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
