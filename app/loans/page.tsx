import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loan programs compared",
  description:
    "Conventional, VA, FHA, jumbo and self-employed / DSCR loans compared for Volusia County buyers: down payment, credit, mortgage insurance and who each one suits.",
};

// Typical programme guidelines. Lender overlays vary — confirm against
// [LENDER_NAME]'s current guidelines before launch.
const programs = [
  {
    id: "conventional",
    name: "Conventional",
    figure: "3%",
    figureLabel: "minimum down",
    summary:
      "The most flexible loan for buyers with solid credit. It works for a primary home, a second home at the beach, or a rental.",
    down: "3% on a primary home; 10% on a second home; 15% and up on a rental",
    credit: "Stricter. Usually a 620 score or higher, with better pricing as scores rise",
    insurance: "Monthly PMI under 20% down. It comes off once you reach 20% equity",
    ideal: "Strong credit, steady income, and anyone buying a second home",
  },
  {
    id: "va",
    name: "VA",
    figure: "$0",
    figureLabel: "down payment",
    summary:
      "Earned by service. Finance the full price with no monthly mortgage insurance, for veterans, active duty and eligible surviving spouses.",
    down: "0% for eligible borrowers",
    credit: "Flexible. The VA sets no minimum score; lenders set their own",
    insurance: "No monthly PMI. A one-time funding fee that can be financed, waived for veterans with a service-connected disability",
    ideal: "Veterans, service members and military families buying a primary home",
  },
  {
    id: "fha",
    name: "FHA",
    figure: "3.5%",
    figureLabel: "minimum down",
    summary:
      "A government-insured loan with forgiving credit rules. Popular with first-time buyers, and gift funds can cover the down payment.",
    down: "3.5% with a 580 score or higher",
    credit: "Most flexible. Lower scores and higher debt-to-income ratios allowed",
    insurance: "An upfront premium plus monthly MIP, usually for the life of the loan",
    ideal: "First-time buyers and anyone rebuilding credit",
  },
  {
    id: "jumbo",
    name: "Jumbo",
    figure: "$832,750",
    figureLabel: "is where jumbo starts in Volusia County (2026)",
    summary:
      "For loan amounts above the conforming limit: oceanfront homes, larger properties and high-value condos.",
    down: "Usually 10% to 20%",
    credit: "Strictest. Often a 700 score or higher, plus cash reserves after closing",
    insurance: "Varies by lender. Often none with 20% down",
    ideal: "Buyers of higher-priced homes with strong income and assets",
  },
  {
    id: "self-employed",
    name: "Self-Employed / DSCR",
    figure: "0",
    figureLabel: "tax returns needed",
    summary:
      "Qualify on bank statements instead of tax returns, or on the rent a property earns (DSCR) instead of your personal income.",
    down: "Usually 10% to 25%",
    credit: "Moderate. Score minimums vary by lender; rates run higher than standard loans",
    insurance: "Usually none",
    ideal: "Business owners, 1099 earners and real estate investors",
  },
];

const columns = [
  { key: "down", label: "Minimum Down Payment" },
  { key: "credit", label: "Credit Flexibility" },
  { key: "insurance", label: "Mortgage Insurance (PMI / Funding Fee)" },
  { key: "ideal", label: "Ideal Borrower Profile" },
] as const;

const coastalNotes = [
  {
    title: "Homeowners and windstorm insurance",
    body: `Insurance is part of your payment, and in coastal Florida it varies widely with a home's age, roof and distance from the water. ${site.name} works a realistic premium into your numbers during pre-approval, and tells you when a wind mitigation report or a four-point inspection is likely to be needed.`,
  },
  {
    title: "Flood zones",
    body: "Homes in a FEMA special flood hazard area need flood insurance on most loans. The flood zone is checked as soon as you have an address, so the cost is in your budget before you make an offer, not after.",
  },
  {
    title: "Florida homestead exemption",
    body: "If the home is your primary residence you can file for homestead, which lowers the taxable value and caps yearly increases. A seller's tax bill often reflects years of that cap, so your first-year taxes can be higher than theirs. Your estimate is based on your purchase price.",
  },
];

export default function LoansPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-20">
          <h1 className="display max-w-[16ch] text-h1">
            Loan programs for Volusia County buyers.
          </h1>
          <p className="mt-6 max-w-[60ch] text-lead">
            Five loans cover nearly every purchase here, from a first home in
            DeLand to an oceanfront condo in Daytona Beach Shores. Here is
            what each one asks of you, side by side.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">The five programs</h2>
          <ul>
            {programs.map((program) => (
              <li
                key={program.id}
                id={program.id}
                className="scroll-mt-24 border-b border-line first:border-t"
              >
                <Link
                  href="/pre-approve"
                  className="group grid gap-x-10 gap-y-4 py-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-4">
                    <p className="display nums text-[clamp(2.25rem,4vw,3rem)] leading-none text-navy">
                      {program.figure}
                    </p>
                    <p className="mt-1 text-small text-muted">{program.figureLabel}</p>
                  </div>
                  <div className="lg:col-span-6">
                    <h3 className="display text-[1.75rem] leading-tight transition-colors group-hover:text-terracotta-700">
                      {program.name}
                    </h3>
                    <p className="mt-2 max-w-[56ch]">{program.summary}</p>
                  </div>
                  <p className="font-semibold text-navy underline decoration-[1.5px] underline-offset-4 group-hover:text-terracotta-700 lg:col-span-2 lg:text-right">
                    Get pre-approved
                    <span className="sr-only"> for a {program.name} loan</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section className="section border-y border-line bg-sand-200">
        <div className="container-page">
          <h2 className="display text-h2">Side by side</h2>
          <p className="mt-4 max-w-[60ch] text-muted">
            Typical guidelines. Your exact terms depend on your credit,
            income and the property.
          </p>

          {/* Wide screens: one table */}
          <div className="mt-10 hidden overflow-hidden rounded-panel border border-line bg-white lg:block">
            <table className="w-full table-fixed border-collapse text-left text-[0.9375rem] leading-snug">
              <caption className="sr-only">
                Loan programs compared by down payment, credit, mortgage
                insurance and ideal borrower
              </caption>
              <thead>
                <tr className="bg-navy text-sand">
                  <th scope="col" className="w-[16%] px-5 py-4 font-semibold">
                    Loan
                  </th>
                  {columns.map((column) => (
                    <th key={column.key} scope="col" className="px-5 py-4 font-semibold">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {programs.map((program) => (
                  <tr key={program.id} className="border-t border-line align-top">
                    <th scope="row" className="display px-5 py-5 text-xl font-medium text-navy">
                      {program.name}
                    </th>
                    {columns.map((column) => (
                      <td key={column.key} className="nums px-5 py-5">
                        {program[column.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Small screens: one block per loan */}
          <div className="mt-10 grid gap-4 lg:hidden">
            {programs.map((program) => (
              <details
                key={program.id}
                className="group rounded-control border border-line bg-white"
                open={program.id === "conventional"}
              >
                <summary className="display flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 text-xl text-navy [&::-webkit-details-marker]:hidden">
                  {program.name}
                  <svg aria-hidden="true" className="flex-none transition-transform group-open:rotate-180" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <dl className="nums border-t border-line px-5 pb-2">
                  {columns.map((column) => (
                    <div key={column.key} className="border-b border-line py-3 last:border-b-0">
                      <dt className="text-small font-semibold text-muted">{column.label}</dt>
                      <dd className="mt-0.5">{program[column.key]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Coastal notes */}
      <section className="on-dark section bg-navy text-sand">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="display text-h2">Florida &amp; Coastal Buyer Notes</h2>
            <p className="mt-4 text-lead text-sand/80">
              Three costs catch buyers off guard here. {site.name} puts all
              three on the table early in pre-approval.
            </p>
          </div>
          <ul className="lg:col-span-8">
            {coastalNotes.map((note) => (
              <li key={note.title} className="border-b border-navy-700 py-6 first:border-t">
                <h3 className="display text-h3">{note.title}</h3>
                <p className="mt-2 max-w-[62ch] text-sand/80">{note.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-[44ch]">
            <h2 className="display text-h2">Not sure which one fits?</h2>
            <p className="mt-3 text-lead">
              Answer four short questions and {site.name} will tell you which
              loan suits you and why.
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
