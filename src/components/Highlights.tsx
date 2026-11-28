import { about } from "@/lib/data";

/** Midnight proof strip under the hero — the numbers a recruiter scans first. */
export default function Highlights() {
  return (
    <section aria-label="Highlights" className="bg-surface-inverse text-ink-inverse">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:grid-cols-4 md:px-10">
        {about.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse gap-2 py-8 md:py-10 ${
              i % 2 ? "pl-6" : "pr-6"
            } md:px-8 ${i > 0 ? "md:border-l md:border-denim-500" : ""} ${
              i % 2 ? "border-l border-denim-500 md:border-l" : ""
            }`}
          >
            <dt className="db-eyebrow !text-denim-200">{stat.label}</dt>
            <dd className="font-display text-[clamp(40px,5vw,56px)] leading-none text-ink-inverse">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
