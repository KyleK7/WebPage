import { FileCheck2, MapPin, Phone, Waves } from "lucide-react";

import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

/**
 * Four reasons to use a local lender, as an uneven grid of flat, hairline-
 * bordered tiles on survey ink. Shared by the home and About pages.
 */
export default function LocalEdgeBento({ id }: { id?: string }) {
  return (
    <section id={id} className="on-dark section bg-plat text-film">
      <div className="container-page">
        <h2 className="display max-w-[20ch] text-h2">
          Why local beats online call centers
        </h2>
        <p className="mt-4 max-w-[52ch] text-lead text-film/80">
          An online lender can quote a rate. Getting an offer accepted and
          closed on time in Volusia County takes someone who works here.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-6">
          <Reveal as="li" className="md:col-span-4">
            <article className="bento-tile h-full md:flex md:flex-col md:justify-between md:gap-10">
              <FileCheck2 aria-hidden="true" className="size-8 text-chart-tax" strokeWidth={1.5} />
              <div className="mt-6 md:mt-0">
                <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
                  Same-day verified pre-approval letters
                </h3>
                <p className="mt-3 max-w-[48ch] text-film/80">
                  Custom-tailored to the exact property address before you
                  submit an offer.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal as="li" delay={0.06} className="md:col-span-2 md:row-span-2">
            <article className="bento-tile flex h-full flex-col">
              <MapPin aria-hidden="true" className="size-8 text-chart-insurance" strokeWidth={1.5} />
              <h3 className="display mt-6 text-h3 leading-tight">
                Local listing agent reputation
              </h3>
              <p className="mb-6 mt-3 text-film/80">
                Port Orange &amp; Volusia County agents recognize{" "}
                {site.lender} closes on time.
              </p>
              <ul className="nums mt-auto grid gap-2 border-t border-plat-700 pt-5 text-small font-semibold">
                {["Ormond Beach", "Daytona Beach", "Port Orange", "New Smyrna Beach", "DeLand"].map(
                  (town) => (
                    <li key={town} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`size-2 flex-none rounded-full ${town === "Port Orange" ? "bg-stake" : "bg-film/60"}`}
                      />
                      {town}
                    </li>
                  ),
                )}
              </ul>
            </article>
          </Reveal>

          <Reveal as="li" delay={0.1} className="md:col-span-2">
            <article className="bento-tile h-full">
              <Waves aria-hidden="true" className="size-8 text-chart-tax" strokeWidth={1.5} />
              <h3 className="display mt-6 text-h3 leading-tight">
                Florida insurance &amp; condo expertise
              </h3>
              <p className="mt-3 text-film/80">
                We factor windstorm, flood zones, and HOA budgets upfront, so
                there are no closing-week surprises.
              </p>
            </article>
          </Reveal>

          <Reveal as="li" delay={0.14} className="md:col-span-2">
            <article className="bento-tile flex h-full flex-col">
              <Phone aria-hidden="true" className="size-8 text-chart-insurance" strokeWidth={1.5} />
              <h3 className="display mt-6 text-h3 leading-tight">
                Direct cell &amp; weekend access
              </h3>
              <p className="mt-3 text-film/80">
                Text or call {site.name} when making Sunday offers.
              </p>
              <a
                href={site.phoneHref}
                className="nums link mt-auto inline-flex min-h-11 items-center self-start break-words pt-3 font-semibold"
              >
                {site.phone}
              </a>
            </article>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
