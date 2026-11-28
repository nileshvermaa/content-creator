/**
 * Denim Blue design-system primitives, ported from the system's components/bundle.js.
 * Icon paths are copied verbatim (24px grid, 1.5px stroke, round caps).
 */
import type { CSSProperties, ReactNode } from "react";

const ICONS = {
  "arrow-right": '<path d="M4 12h15"/><path d="M13 6l6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  "chevron-right": '<path d="M9 6l6 6-6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  camera:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7l1.5-3h4l1.5 3"/><circle cx="12" cy="13.5" r="3.5"/>',
  "instagram-grid":
    '<rect x="3.5" y="3.5" width="17" height="17" rx="1"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/>',
  "book-open":
    '<path d="M12 6.5C10 5 7 4.5 3.5 5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v14"/>',
  calendar:
    '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  download: '<path d="M12 4v12"/><path d="M6 11l6 6 6-6"/><path d="M4 20h16"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 20,
  className,
  title,
}: {
  name: IconName;
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block flex-none ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

/** Four-point star — the only decorative glyph. Scatter 2–3 at mixed sizes. */
export function Sparkle({
  size = 32,
  className,
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      style={style}
    >
      <path
        fill="currentColor"
        d="M12 0C13.2 7.6 16.4 10.8 24 12 16.4 13.2 13.2 16.4 12 24 10.8 16.4 7.6 13.2 0 12 7.6 10.8 10.8 7.6 12 0Z"
      />
    </svg>
  );
}

/** Circular seal with text on a ring and an italic monogram. */
export function Emblem({
  text,
  monogram,
  label,
  size = 160,
  id,
  className,
}: {
  text: string;
  monogram: string;
  label: string;
  size?: number;
  id: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={className}
    >
      <circle cx="100" cy="100" r="96" className="db-emblem__fill" />
      <circle cx="100" cy="100" r="86" className="db-emblem__ring" />
      <circle cx="100" cy="100" r="58" className="db-emblem__ring" />
      <defs>
        <path id={id} d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" />
      </defs>
      <text className="db-emblem__ring-text">
        <textPath href={`#${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
      <text x="100" y="114" textAnchor="middle" className="db-emblem__mono" fontSize={monogram.length > 2 ? 36 : 44}>
        {monogram}
      </text>
    </svg>
  );
}

export function Eyebrow({
  children,
  rule = false,
  className = "",
}: {
  children: ReactNode;
  rule?: boolean;
  className?: string;
}) {
  return (
    <p className={`db-eyebrow ${rule ? "db-eyebrow--rule" : ""} ${className}`}>{children}</p>
  );
}

/** Section opener: eyebrow, Bodoni display headline, optional single script word. */
export function SectionHead({
  eyebrow,
  title,
  script,
  lede,
  inverse = false,
  id,
}: {
  eyebrow: string;
  title: string;
  script?: string;
  lede?: string;
  inverse?: boolean;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow className={inverse ? "!text-denim-200" : ""}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`mt-4 font-display text-[clamp(40px,6vw,64px)] font-normal leading-[1] tracking-[-0.01em] ${
          inverse ? "text-ink-inverse" : "text-ink"
        }`}
      >
        {title}
        {script && (
          <>
            {" "}
            <span
              className={`font-script text-[1.08em] leading-none tracking-normal ${
                inverse ? "text-denim-200" : "text-ink-brand"
              }`}
            >
              {script}
            </span>
          </>
        )}
      </h2>
      {lede && (
        <p
          className={`mt-5 max-w-[60ch] text-[18px] leading-[28px] ${
            inverse ? "text-denim-200" : "text-ink-muted"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
