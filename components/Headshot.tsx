import Image from "next/image";

import { site } from "@/lib/site";

/** Arched frame for the loan officer's portrait (public/headshot.jpg). */
export default function Headshot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-b-panel rounded-t-[999px] bg-navy ${className}`}
    >
      <Image
        src="/headshot.jpg"
        alt={`Portrait of ${site.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 26rem, 20rem"
        className="object-cover object-[50%_20%]"
      />
    </div>
  );
}
