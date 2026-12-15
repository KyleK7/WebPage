import Image from "next/image";

import { DEFAULTS, estimate } from "@/lib/payment";
import { site } from "@/lib/site";

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// An example lot, drawn the way a boundary survey draws one. Not to scale
// and not a real parcel.
const A = [70, 64];
const B = [432, 40];
const C = [458, 332];
const D = [96, 356];
const lot = `M${A} L${B} L${C} L${D} Z`;

/** A bearing-and-distance label laid along one side of the lot. */
function Call({ from, to, text, flip = false, offset = -12 }: {
  from: number[];
  to: number[];
  text: string;
  flip?: boolean;
  offset?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  let angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  if (flip) angle += 180;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <text
      transform={`translate(${mx} ${my}) rotate(${angle}) translate(0 ${offset})`}
      textAnchor="middle"
      fontSize="15"
      fill="var(--color-muted)"
    >
      {text}
    </text>
  );
}

/**
 * The home page hero: a survey plat of an example lot with the calculator's
 * opening payment written inside it, and a title block naming the loan
 * officer, as a surveyor's title block names the surveyor.
 */
export default function PlatSheet() {
  const { total } = estimate(DEFAULTS);

  return (
    <figure className="plat-sheet rounded-panel border border-line bg-white">
      <svg
        viewBox="0 0 520 420"
        role="img"
        aria-label={`Drawing of an example lot. On a ${usd(DEFAULTS.price)} home with ${DEFAULTS.downPct}% down at ${DEFAULTS.rate}%, the estimated payment is about ${usd(total)} a month including Florida taxes and insurance.`}
        className="block w-full"
        fontFamily="var(--font-sans)"
      >
        {/* Building setback, dashed inside the lot line */}
        <path
          d="M118 100 L398 82 L418 300 L138 316 Z"
          fill="none"
          stroke="var(--color-lotline)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
        {/* House footprint and driveway */}
        <path d="M352 98 L392 95 L399 188 L359 191 Z" fill="var(--color-film)" stroke="var(--color-plat)" strokeWidth="1.5" />
        <path d="M366 191 L390 189 L402 334 L378 336 Z" fill="var(--color-film-200)" stroke="none" />

        {/* The lot line draws itself in once */}
        <path
          d={lot}
          pathLength={1}
          className="plat-line"
          fill="none"
          stroke="var(--color-plat)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Corner pins; the stake flag marks the front corner */}
        {[A, B, C].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="white" stroke="var(--color-plat)" strokeWidth="2" className="plat-pin" />
        ))}
        <g className="plat-pin">
          <circle cx={D[0]} cy={D[1]} r="5" fill="var(--color-stake)" />
          <path d={`M${D[0]} ${D[1]} V${D[1] - 30} l18 7 -18 7`} fill="var(--color-stake)" stroke="var(--color-stake)" strokeWidth="2" strokeLinejoin="round" />
        </g>

        <Call from={A} to={B} text={"N 86°12′ E   120.00′"} />
        <Call from={B} to={C} text={"S 05°08′ E   97.50′"} />
        <Call from={C} to={D} text={"S 86°12′ W   120.00′"} flip offset={24} />
        <Call from={D} to={A} text={"N 05°08′ W   97.50′"} flip offset={24} />

        <text x="146" y="134" fontSize="17" fontWeight="700" fill="var(--color-plat)">Lot 14</text>

        {/* The payment, written where a plat writes the lot's area */}
        <g className="plat-figure">
          <text x="246" y="232" textAnchor="middle" fontSize="60" fontWeight="800" letterSpacing="-2" fill="var(--color-plat)">
            {usd(total)}
          </text>
          <text x="246" y="262" textAnchor="middle" fontSize="17" fill="var(--color-ink)">
            a month with Florida taxes
          </text>
          <text x="246" y="284" textAnchor="middle" fontSize="17" fill="var(--color-ink)">
            and insurance included
          </text>
        </g>

        {/* Street frontage */}
        <text x="276" y="398" textAnchor="middle" fontSize="15" fill="var(--color-muted)" transform="rotate(-3.8 276 398)">
          Street frontage
        </text>

        {/* North arrow */}
        <g transform="translate(484 92)" fill="var(--color-plat)">
          <path d="M0 -26 L9 10 L0 3 L-9 10 Z" />
          <text y="30" textAnchor="middle" fontSize="15" fontWeight="700">N</text>
        </g>
      </svg>

      {/* Title block */}
      <figcaption className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-line p-4 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,11rem)] sm:p-5">
        <div className="relative size-[4.5rem] overflow-hidden rounded-control border border-line bg-plat sm:size-20">
          <Image
            src="/headshot.jpg"
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="5rem"
            className="object-cover object-[50%_20%]"
          />
        </div>
        <div className="min-w-0 self-center">
          <p className="display break-words text-xl leading-tight text-plat">{site.name}</p>
          <p className="text-small text-muted">{site.title}</p>
          <p className="nums mt-1 break-words text-small font-semibold text-plat">
            {site.nmls}
            <br />
            {site.lender}
          </p>
        </div>
        <p className="col-span-2 border-t border-line pt-3 text-small text-muted sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          Example: a {usd(DEFAULTS.price)} home, {DEFAULTS.downPct}% down,{" "}
          {DEFAULTS.rate}% for 30 years.{" "}
          <a href="#calculator" className="link inline-flex min-h-11 items-center text-plat">
            Try your own numbers
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
