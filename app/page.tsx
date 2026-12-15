import Link from "next/link";

import LocalEdgeBento from "@/components/LocalEdgeBento";
import { Reveal } from "@/components/Motion";
import PaymentCalculator from "@/components/PaymentCalculator";
import PlatSheet from "@/components/PlatSheet";
import ProgramTabs from "@/components/ProgramTabs";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import { site } from "@/lib/site";

const steps = [
  {
    title: "15-minute strategy call",
    body: "We talk through your budget, timeline and the kind of home you want. You leave knowing which loan fits and what to gather.",
  },
  {
    title: "Same-day verified pre-approval",
    body: "Send your documents and your income and assets are reviewed up front, so the letter holds up when a listing agent calls to check it.",
  },
  {
    title: "On-time closing in Port Orange",
    body: "One person keeps you, your agent and the title company on the same page, from contract to keys.",
  },
];

// Sample placeholder reviews — swap with verified borrower quotes before launch
// Set SAMPLE_REVIEWS to false once every quote below is a real borrower's
// own words; that removes the on-page "sample" notice.
const SAMPLE_REVIEWS = true;
const reviews = [
  {
    quote:
      "Kyle walked us through the flood and wind insurance numbers before we made an offer, so the payment we closed on was the one we had planned for.",
    name: "Danielle R.",
    city: "Port Orange",
  },
  {
    quote:
      "Our condo needed extra HOA paperwork. He chased it down himself and we still closed on the date in the contract.",
    name: "Marcus and Jen T.",
    city: "New Smyrna Beach",
  },
  {
    quote:
      "I texted on a Sunday about a house we had just seen, and had an updated letter for our agent that afternoon.",
    name: "Carol W.",
    city: "Ormond Beach",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-page hero grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-6">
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
                Start 3-minute pre-approval
              </Link>
              <a href="#calculator" className="btn btn-secondary">
                Calculate payment
              </a>
            </div>
            <p className="mt-6 text-small text-muted">
              No hard credit pull to get started.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <PlatSheet />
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
      <section id="programs" className="section border-y border-line bg-film-200">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className="display max-w-[18ch] text-h2">
              Loans that fit how Volusia County buys
            </h2>
            <Link href="/loans" className="link inline-flex min-h-11 items-center text-plat">
              Compare all loan programs
            </Link>
          </div>

          <div className="mt-10">
            <ProgramTabs />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="section">
        <div className="container-page">
          <h2 className="display text-h2">Three steps from hello to keys</h2>
          <ol className="mt-10 grid gap-8 lg:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.07} className="flex gap-5 lg:block">
                <div className="flex flex-none flex-col items-center lg:flex-row">
                  <span className="display nums flex size-12 flex-none items-center justify-center rounded-full bg-plat text-xl text-film">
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
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <LocalEdgeBento id="why-local" />

      {/* Reviews and service area */}
      <section id="reviews" className="section">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="display text-h2">What local borrowers say</h2>
            {SAMPLE_REVIEWS && (
              <p className="mt-4 inline-block rounded-control bg-field-100 px-3 py-1.5 text-small font-semibold text-plat">
                Sample reviews shown for layout. Real borrower reviews go here.
              </p>
            )}

            <figure className="mt-10">
              <blockquote className="display text-[clamp(1.5rem,2.6vw,2rem)] leading-snug text-plat">
                <p className="break-words">&ldquo;{reviews[0].quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold text-plat">{reviews[0].name}</span>
                <span className="block text-muted">Closed in {reviews[0].city}</span>
              </figcaption>
            </figure>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              {reviews.slice(1).map((review) => (
                <figure key={review.name}>
                  <blockquote>
                    <p className="break-words">&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-3">
                    <span className="font-semibold text-plat">{review.name}</span>
                    <span className="block text-muted">Closed in {review.city}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <aside
            aria-labelledby="service-area-heading"
            className="grid items-center gap-6 self-start border-t border-line pt-8 sm:grid-cols-[minmax(0,15rem)_1fr] lg:col-span-5 lg:grid-cols-1 lg:rounded-panel lg:border lg:bg-white lg:p-8"
          >
            <ServiceAreaMap className="w-full max-w-[15rem] lg:mx-auto lg:max-w-[19rem]" />
            <div>
              <h3 id="service-area-heading" className="display text-h3">Based in Port Orange</h3>
              <p className="mt-2 max-w-[40ch]">
                Closing loans up and down the Volusia County coast and inland
                to DeLand, with the same local title companies and agents
                each time.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="section bg-film-200">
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
              Start 3-minute pre-approval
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
