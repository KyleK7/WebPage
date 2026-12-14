import { FileCheck2, MapPin, Phone, Waves } from "lucide-react";

import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

/**
 * Four reasons to use a local lender, as an uneven grid of glass tiles on
 * navy. Shared by the home and About pages.
 */
export default function LocalEdgeBento({ id }: { id?: string }) {
  return (
    <section id={id} className="on-dark section relative overflow-clip bg-navy text-sand">
      {/* Soft colour behind the tiles so their glass has something to blur. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/4 size-[26rem] rounded-full bg-teal/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 size-[22rem] rounded-full bg-terracotta/20 blur-3xl" />
      </div>

      <div className="container-page relative">
        <h2 className="display max-w-[20ch] text-h2">
          Why Local Beats Online Call Centers
        </h2>
        <p className="mt-4 max-w-[52ch] text-lead text-sand/80">
          An online lender can quote a rate. Getting an offer accepted and
          closed on time in Volusia County takes someone who works here.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-6">
          <Reveal as="li" className="md:col-span-4">
            <article className="bento-tile h-full md:flex md:flex-col md:justify-between md:gap-10">
              <FileCheck2 aria-hidden="true" className="size-8 text-chart-tax" strokeWidth={1.5} />
              <div className="mt-6 md:mt-0">
                <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
                  Same-Day Verified Pre-Approval Letters
                </h3>
                <p className="mt-3 max-w-[48ch] text-sand/80">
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
                Local Listing Agent Reputation
              </h3>
              <p className="mb-6 mt-3 text-sand/80">
                Port Orange &amp; Volusia County agents recognize{" "}
                {site.lender} closes on time.
              </p>
              <ul className="nums mt-auto grid gap-2 border-t border-white/15 pt-5 text-small font-semibold">
                {["Ormond Beach", "Daytona Beach", "Port Orange", "New Smyrna Beach", "DeLand"].map(
                  (town) => (
                    <li key={town} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`size-2 flex-none rounded-full ${town === "Port Orange" ? "bg-terracotta" : "bg-sand/60"}`}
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
                Florida Insurance &amp; Condo Expertise
              </h3>
              <p className="mt-3 text-sand/80">
                We factor windstorm, flood zones, and HOA budgets upfront, so
                there are no closing-week surprises.
              </p>
            </article>
          </Reveal>

          <Reveal as="li" delay={0.14} className="md:col-span-2">
            <article className="bento-tile flex h-full flex-col">
              <Phone aria-hidden="true" className="size-8 text-chart-insurance" strokeWidth={1.5} />
              <h3 className="display mt-6 text-h3 leading-tight">
                Direct Cell &amp; Weekend Access
              </h3>
              <p className="mt-3 text-sand/80">
                Text or call {site.name} when making Sunday offers.
              </p>
              <a
                href={site.phoneHref}
                className="nums link mt-auto inline-flex min-h-11 items-center self-start break-all pt-3 font-semibold"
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
