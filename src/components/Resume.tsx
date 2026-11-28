import Reveal from "./Reveal";
import { Emblem, Eyebrow, Icon, SectionHead } from "./ds";
import { hasResume } from "@/lib/resume";
import {
  site,
  experience,
  education,
  certifications,
  projects,
  skills,
  achievements,
} from "@/lib/data";

function ColumnTitle({ children }: { children: string }) {
  return (
    <h3 className="db-eyebrow db-eyebrow--rule !text-ink-brand">{children}</h3>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="bg-surface-raised">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            eyebrow="Experience & education"
            title="The short"
            script="version"
            lede="Five roles across fitness, finance, pharma and my own creator business — plus an MBA in progress."
          />
          {hasResume && (
            <a
              href={site.resume}
              download="Pragati-Srivastava-Resume.pdf"
              className="db-btn db-btn--primary db-btn--md"
            >
              <Icon name="download" size={18} />
              Download résumé (PDF)
            </a>
          )}
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <ColumnTitle>Experience</ColumnTitle>
            <ol className="mt-2">
              {experience.map((job, i) => (
                <li key={job.company} className="border-b border-line py-7 last:border-0">
                  <Reveal delay={0.04 * i}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="db-eyebrow">{job.period}</span>
                      {job.current && <span className="db-tag db-tag--denim">Now</span>}
                    </div>
                    <h4 className="mt-3 font-serif text-[24px] font-semibold leading-[1.2] text-ink">
                      {job.role}
                    </h4>
                    <p className="mt-1 text-[14px] font-bold leading-[20px] text-ink-denim">
                      {job.company} · {job.place}
                    </p>
                    <p className="mt-3 text-[16px] leading-[24px] text-ink">{job.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <li key={tag} className="db-tag db-tag--oat">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-12 md:col-span-5">
            {/* achievement first: it's the newest headline */}
            <div>
              <ColumnTitle>Achievement</ColumnTitle>
              {achievements.map((a) => (
                <div
                  key={a.title}
                  className="mt-5 flex items-center gap-5 rounded-[12px] bg-surface-tint p-5"
                >
                  <Emblem
                    id="resume-medal"
                    text="STATE LEVEL ✦ GOLD MEDALLIST ✦ 2026 ✦ "
                    monogram="Gold"
                    label={`${a.title}, ${a.year}`}
                    size={88}
                    className="flex-none"
                  />
                  <div>
                    <p className="font-serif text-[22px] font-semibold leading-[1.2] text-ink">
                      {a.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-[20px] text-ink-muted">
                      {a.detail} · {a.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <ColumnTitle>Skills</ColumnTitle>
              <dl className="mt-2">
                {skills.map((row) => (
                  <div key={row.group} className="border-b border-line py-4 last:border-0">
                    <dt className="db-eyebrow !text-ink-denim">{row.group}</dt>
                    <dd className="mt-1.5 text-[14px] leading-[20px] text-ink">
                      {row.items.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <ColumnTitle>Education</ColumnTitle>
              <ul className="mt-2">
                {education.map((e) => (
                  <li key={e.degree} className="border-b border-line py-4 last:border-0">
                    <p className="font-serif text-[20px] font-semibold leading-[1.2] text-ink">
                      {e.degree}
                    </p>
                    <p className="mt-1 text-[14px] leading-[20px] text-ink-muted">
                      {e.school} · {e.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ColumnTitle>Certifications</ColumnTitle>
              <ul className="mt-2">
                {certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex justify-between gap-4 border-b border-line py-3 text-[14px] leading-[20px] last:border-0"
                  >
                    <span>
                      <span className="font-bold text-ink">{c.name}</span>
                      <span className="block text-ink-muted">{c.org}</span>
                    </span>
                    <span className="text-ink-muted">{c.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ColumnTitle>Strategy project</ColumnTitle>
              {projects.map((p) => (
                <article key={p.title} className="mt-4">
                  <Eyebrow>Academic project · IIT Patna</Eyebrow>
                  <h4 className="mt-2 font-serif text-[20px] font-semibold leading-[1.2] text-ink">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[20px] text-ink-muted">
                    {p.description}
                  </p>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="db-btn db-btn--link mt-3 text-[14px]"
                  >
                    {p.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
