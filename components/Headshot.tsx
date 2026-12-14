import Image from "next/image";

import { site } from "@/lib/site";

/**
 * Arched frame for the loan officer's portrait: a white mat with a 1px
 * hairline around a 4:5 arch. To change the photo, replace
 * public/headshot.jpg; any image is cropped to the 4:5 arch.
 */
export default function Headshot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-b-panel rounded-t-[999px] border border-line bg-white p-2 ${className}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-b-[12px] rounded-t-[999px] bg-navy">
      <Image
        src="/headshot.jpg"
        alt={`Portrait of ${site.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 26rem, 20rem"
        className="object-cover object-[50%_20%]"
      />
      </div>
    </div>
  );
}
