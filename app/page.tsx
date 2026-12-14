import { ChevronRight } from "lucide-react";
import Link from "next/link";

import Headshot from "@/components/Headshot";
import PaymentCalculator from "@/components/PaymentCalculator";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import { site } from "@/lib/site";

const featuredProgram = {
  name: "Conventional Loans",
  line: "Best for strong credit & primary or second homes",
  detail:
    "As little as 3% down on a primary home, and mortgage insurance that comes off once you've built enough equity.",
};

const programs = [
  {
    name: "VA Home Loans",
    line: "$0 down & zero PMI for our Volusia County veterans & military families",
    href: "/loans#va",
  },
  {
    name: "FHA Loans",
    line: "Flexible credit guidelines & 3.5% down for first-time buyers",
    href: "/loans#fha",
  },
  {
    name: "Self-Employed & DSCR",
    line: "Bank-statement & rental cash-flow loans for business owners & investors",
    href: "/loans#self-employed",
  },
  {
    name: "Refinance & Equity",
    line: "Rate-and-term or cash-out strategies",
    href: "/pre-approve",
  },
];

const steps = [
  {
    title: "15-Min Strategy Call",
    body: "We talk through your budget, timeline and the kind of home you want. You leave knowing which loan fits and what to gather.",
  },
  {
    title: "Same-Day Verified Pre-Approval",
    body: "Send your documents and your income and assets are reviewed up front, so the letter holds up when a listing agent calls to check it.",
  },
  {
    title: "On-Time Closing in Port Orange",
    body: "One person keeps you, your agent and the title company on the same page, from contract to keys.",
  },
];

// Replace with real borrower reviews. The city labels show the mix to aim for.
const reviews = [
  { quote: "[REVIEW_1_QUOTE]", name: "[REVIEW_1_NAME]", city: "Port Orange" },
  { quote: "[REVIEW_2_QUOTE]", name: "[REVIEW_2_NAME]", city: "New Smyrna Beach" },
  { quote: "[REVIEW_3_QUOTE]", name: "[REVIEW_3_NAME]", city: "Ormond Beach" },
];

const localEdge = [
  {
    title: "Agents here know the name",
    body: "Listing agents pick up the phone to check a pre-approval. A letter from a local lender they've closed with before carries weight against other offers.",
  },
  {
    title: "Condo and HOA rules, checked first",
    body: "Florida condo approvals depend on the building's reserves, inspections and insurance. Those questions get asked before you're under contract, not a week before closing.",
  },
  {
    title: "Flood and wind insurance, priced early",
    body: "Flood zones and windstorm coverage can move a monthly payment by hundreds of dollars. You see those numbers during pre-approval.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-page hero grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <h1 className="display text-h1">
              Clear, stress-free home financing in Port Orange &amp; Volusia
              County.
            </h1>
            <p className="mt-6 max-w-[54ch] text-lead">
              Fast local pre-approvals, and a direct line to the person
              handling your loan. Call or text and you hear back from{" "}
              {site.name}, not a call center.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/pre-approve" className="btn btn-primary">
                Start 3-Minute Pre-Approval
              </Link>
              <a href="#calculator" className="btn btn-secondary">
                Calculate Payment
              </a>
            </div>
            <p className="mt-6 text-small text-muted">
              No hard credit pull to get started.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-[22rem] lg:mr-0">
              <Headshot />
              <div className="relative mx-4 -mt-6 rounded-control border border-line bg-white px-5 py-4">
                <p className="display break-words text-xl text-navy">{site.name}</p>
                <p className="text-small text-muted">{site.title}</p>
                <ul className="nums mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-small font-semibold text-navy">
                  <li className="min-w-0 break-words">{site.nmls}</li>
                  <li className="min-w-0 break-words">{site.lender}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section">
        <div className="container-page">
          <div className="max-w-[60ch]">
            <h2 className="display text-h2">What would the payment be?</h2>
            <p className="mt-4 text-lead">
              Move the sliders or type your own numbers. Keep taxes and
              insurance switched on to see what owning in Florida costs each
              month, not only the loan.
            </p>
          </div>
          <div className="mt-10">
            <PaymentCalculator />
          </div>
        </div>
      </section>

      {/* Loan programs */}
      <section id="programs" className="section border-y border-line bg-sand-200">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="display max-w-[18ch] text-h2">
              Loans that fit how Volusia County buys
            </h2>
            <Link href="/loans" className="link inline-flex min-h-11 items-center text-navy">
              Compare all loan programs
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <Link
              href="/loans#conventional"
              className="on-dark panel group flex flex-col justify-between gap-10 bg-navy text-sand lg:col-span-5"
            >
              <div>
                <h3 className="display text-[1.75rem] leading-tight">
                  {featuredProgram.name}
                </h3>
                <p className="mt-3 text-lead">{featuredProgram.line}</p>
                <p className="mt-4 text-sand/80">{featuredProgram.detail}</p>
              </div>
              <p className="font-semibold underline decoration-[1.5px] underline-offset-4 group-hover:text-white">
                Compare conventional with other loans
              </p>
            </Link>

            <ul className="lg:col-span-7">
              {programs.map((program) => (
                <li key={program.name} className="border-b border-line first:border-t">
                  <Link
                    href={program.href}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 sm:grid-cols-[14rem_1fr_auto] sm:gap-x-6"
                  >
                    <h3 className="display text-h3 transition-colors group-hover:text-terracotta-700">
                      {program.name}
                    </h3>
                    <p className="col-start-1 sm:col-start-2">{program.line}</p>
                    <ChevronRight
                      aria-hidden="true"
                      className="col-start-2 row-span-2 row-start-1 size-5 text-muted transition-colors group-hover:text-terracotta-700 sm:col-start-3 sm:row-span-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="section">
        <div className="container-page">
          <h2 className="display text-h2">Three steps from hello to keys</h2>
          <ol className="mt-10 grid gap-8 lg:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-5 lg:block">
                <div className="flex flex-none flex-col items-center lg:flex-row">
                  <span className="display nums flex size-12 flex-none items-center justify-center rounded-full bg-navy text-xl text-sand">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-2 w-px flex-1 bg-line lg:ml-4 lg:mt-0 lg:h-px lg:w-auto"
                    />
                  )}
                </div>
                <div className="pb-2 lg:mt-6 lg:pr-6">
                  <h3 className="display text-h3">{step.title}</h3>
                  <p className="mt-2 max-w-[40ch]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews and local edge */}
      <section id="reviews" className="section border-t border-line">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="display text-h2">What local borrowers say</h2>

            <figure className="mt-10">
              <blockquote className="display text-[clamp(1.5rem,2.6vw,2rem)] leading-snug text-navy">
                <p className="break-words">&ldquo;{reviews[0].quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold text-navy">{reviews[0].name}</span>
                <span className="text-muted">, closed in {reviews[0].city}</span>
              </figcaption>
            </figure>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              {reviews.slice(1).map((review) => (
                <figure key={review.name}>
                  <blockquote>
                    <p className="break-words">&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-3">
                    <span className="font-semibold text-navy">{review.name}</span>
                    <span className="text-muted">, closed in {review.city}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <figure className="mt-12 grid items-center gap-6 border-t border-line pt-8 sm:grid-cols-[minmax(0,17rem)_1fr]">
              <ServiceAreaMap className="w-full max-w-[17rem]" />
              <figcaption>
                <h3 className="display text-h3">Based in Port Orange</h3>
                <p className="mt-2 max-w-[36ch]">
                  Closing loans up and down the Volusia County coast and
                  inland to DeLand, with the same local title companies and
                  agents each time.
                </p>
              </figcaption>
            </figure>
          </div>

          <aside className="on-dark panel self-start bg-navy text-sand lg:col-span-5">
            <h2 className="display text-[1.75rem] leading-tight">
              Why local beats an out-of-state call center
            </h2>
            <ul className="mt-6">
              {localEdge.map((item) => (
                <li key={item.title} className="border-t border-navy-700 py-5 last:pb-0">
                  <h3 className="font-sans text-body font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sand/80">{item.body}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="section border-t border-line bg-sand-200">
        <div className="container-page flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-[40ch]">
            <h2 className="display text-h2">Found a house you like?</h2>
            <p className="mt-3 text-lead">
              Get the pre-approval started now, or call and ask a question
              first.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/pre-approve" className="btn btn-primary">
              Start 3-Minute Pre-Approval
            </Link>
            <a href={site.phoneHref} className="btn btn-secondary nums">
              Call or text {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
