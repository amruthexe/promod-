import { capabilities, facts, profile, tools } from "@/data/portfolio";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface-1 py-28 md:py-44">
      <div className="page">
        <Reveal>
          <p className="eyebrow mb-4">About</p>
          <h2 id="about-title" className="max-w-[18ch] text-headline font-semibold text-ink">
            Story first. Then pace, sound, and finish.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-7">
            <p className="text-lead text-ink">{profile.summary}</p>
            <p className="mt-6 text-lead text-ink-2">{profile.summaryMore}</p>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-4 md:col-start-9">
            <dl className="divide-y divide-hairline border-y border-hairline">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse py-6">
                  <dt className="mt-2 text-footnote text-ink-2">{f.label}</dt>
                  <dd className="text-[3rem] font-semibold leading-none tracking-[-0.04em] text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Tools */}
        <div className="mt-28 grid gap-10 md:mt-40 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <h3 className="text-title font-semibold text-ink">Tools</h3>
            <p className="mt-3 max-w-xs text-body text-ink-2">Premiere Pro and After Effects are the primary workflow.</p>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-8">
            <ul className="border-t border-hairline">
              {tools.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-6 border-b border-hairline py-4">
                  <span className="text-body font-medium text-ink">{t.name}</span>
                  <span className="text-footnote text-ink-3">{t.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Capabilities */}
        <div className="mt-24 grid gap-10 md:mt-32 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-4">
            <h3 className="text-title font-semibold text-ink">Capabilities</h3>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-8">
            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.group}>
                  <h4 className="border-t border-hairline pt-4 text-footnote font-semibold text-ink">{c.group}</h4>
                  <ul className="mt-3 space-y-1.5">
                    {c.items.map((i) => (
                      <li key={i} className="text-body text-ink-2">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
