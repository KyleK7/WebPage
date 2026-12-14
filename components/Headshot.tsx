import { site } from "@/lib/site";

/**
 * Arched frame for the loan officer's portrait.
 * To add the real photo, put it at public/headshot.jpg and replace the
 * placeholder block below with:
 *   <Image src="/headshot.jpg" alt={`Portrait of ${site.name}`} fill
 *          sizes="(min-width: 1024px) 24rem, 80vw" className="object-cover" priority />
 */
export default function Headshot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-b-panel rounded-t-[999px] bg-navy ${className}`}
    >
      <div
        role="img"
        aria-label={`Portrait of ${site.name} (photo to be added)`}
        className="absolute inset-0 flex flex-col items-center justify-end"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 200 250"
          className="h-full w-full text-navy-700"
          fill="currentColor"
          preserveAspectRatio="xMidYMax slice"
        >
          <circle cx="100" cy="112" r="40" />
          <path d="M22 250c0-46 35-78 78-78s78 32 78 78Z" />
        </svg>
        <p className="absolute bottom-5 px-6 text-center text-small font-medium text-sand/80">
          Headshot of {site.name}
        </p>
      </div>
    </div>
  );
}
