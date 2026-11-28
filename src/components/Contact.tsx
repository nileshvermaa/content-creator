import Image from "next/image";
import SocialIcon from "./SocialIcons";
import { Eyebrow, Icon, Sparkle } from "./ds";
import { hasResume } from "@/lib/resume";
import { site, socials } from "@/lib/data";

export default function Contact() {
  return (
    <>
      {/* the Website recipe: ticking band → Midnight footer */}
      <div className="db-pattern--ticking h-[120px]" role="img" aria-label="Ticking stripe pattern" />

      <footer id="contact" className="bg-surface-inverse text-ink-inverse">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-8">
            <Eyebrow className="!text-denim-200">Contact</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(44px,7vw,88px)] font-normal leading-[0.95] tracking-[-0.015em]">
              Let&apos;s make your brand
              <span className="block font-script text-[1.05em] leading-[1.05] tracking-normal text-denim-200">
                unmissable
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-[18px] leading-[28px] text-denim-200">
              {site.availability}. Tell me about the role or the brief.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="db-btn db-btn--primary db-btn--lg">
                <Icon name="mail" size={20} />
                {site.email}
              </a>
              {hasResume && (
                <a
                  href={site.resume}
                  download="Pragati-Srivastava-Resume.pdf"
                  className="db-btn db-btn--outline-inverse db-btn--lg"
                >
                  <Icon name="download" size={20} />
                  Download résumé
                </a>
              )}
            </div>
          </div>

          <figure className="relative hidden md:col-span-4 md:block">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/pragati-garden.jpg"
                alt="Pragati Srivastava in a red tee, posing under a tree in a garden"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <Sparkle size={28} className="absolute -left-4 -top-4 text-denim-200" />
            <Sparkle size={14} className="absolute left-5 -top-7 text-denim-200" />
          </figure>
        </div>

        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="flex flex-col gap-8 border-t border-denim-500 py-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-[28px] leading-none tracking-[0.04em]">PRAGATI</p>
              <p className="mt-2 text-[14px] leading-[20px] text-denim-200">
                {site.role} · {site.location}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label}: ${s.handle}`}
                    className="flex size-11 items-center justify-center rounded-full border border-denim-500 text-ink-inverse transition-colors duration-150 hover:border-ink-inverse hover:bg-ink-inverse hover:text-surface-inverse"
                  >
                    <SocialIcon name={s.label} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="pb-10 text-[12px] leading-[16px] tracking-[0.02em] text-denim-200">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
