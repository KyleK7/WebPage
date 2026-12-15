import Image from "next/image";

import { site } from "@/lib/site";

/**
 * The loan officer's portrait in a parcel frame: a white mat inside a
 * survey-ink line, with a pin at each corner and the stake flag at top
 * left. To change the photo, replace public/headshot.jpg; any image is
 * cropped to 4:5.
 */
export default function Headshot({ className = "" }: { className?: string }) {
  return (
    <div className={`parcel border-2 border-plat bg-white p-2 ${className}`}>
      <span aria-hidden="true" className="pin-b" />
      <div className="relative aspect-[4/5] overflow-hidden bg-plat">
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
