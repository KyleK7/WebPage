import { site } from "@/lib/site";

/**
 * Arched frame for the loan officer's portrait. Until the real photo is in,
 * it shows a flat illustrated portrait drawn in the site's own colours, so
 * there is no stock photo of someone else standing in for a real person.
 *
 * To add the real photo, put it at public/headshot.jpg and replace the
 * <svg> below with:
 *   <Image src="/headshot.jpg" alt={`Portrait of ${site.name}`} fill
 *          sizes="(min-width: 1024px) 24rem, 80vw" className="object-cover" priority />
 */
export default function Headshot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-b-panel rounded-t-[999px] bg-navy ${className}`}
    >
      <svg
        role="img"
        aria-label={`Illustrated portrait of ${site.name}`}
        viewBox="0 0 200 250"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMax slice"
      >
        <circle cx="100" cy="112" r="88" className="fill-navy-700" />
        <path d="M10 250c0-50 40-80 90-80s90 30 90 80Z" className="fill-teal" />
        <path d="M74 174l26 40 26-40-26-8Z" className="fill-white" />
        <path d="M74 174l14 36 12-24ZM126 174l-14 36-12-24Z" className="fill-sand-200" />
        <rect x="87" y="136" width="26" height="44" rx="11" className="fill-line" />
        <ellipse cx="100" cy="106" rx="35" ry="41" className="fill-sand-200" />
        <path
          d="M63 104c-4-32 13-52 37-52s41 18 37 52c-5-19-15-29-37-30s-32 11-37 30Z"
          className="fill-navy"
        />
      </svg>
    </div>
  );
}
