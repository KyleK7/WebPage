import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Loan programs compared",
  description:
    "Conventional, VA, FHA, jumbo and self-employed / DSCR loans compared for Volusia County buyers: down payment, credit, mortgage insurance and who each one suits.",
};

// Typical programme guidelines. Lender overlays vary, so check these
// against your lender's current guidelines before launch.
const programs = [
  {
    id: "conventional",
    name: "Conventional",
    figure: "3%",
    figureLabel: "minimum down",
    summary:
      "The flexible choice for solid credit. Works for a primary home, a beach second home or a rental.",
    down: "3% on a primary home; 10% on a second home; 15% and up on a rental",
    credit: "Stricter. Usually a 620 score or higher, with better pricing as scores rise",
    insurance: "Monthly PMI (private mortgage insurance) under 20% down. It comes off once you reach 20% equity",
    ideal: "Strong credit, steady income, and anyone buying a second home",
  },
  {
    id: "va",
    name: "VA",
    figure: "0%",
    figureLabel: "minimum down",
    summary:
      "Nothing down and no monthly mortgage insurance, for veterans, active duty and eligible spouses.",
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
      "Forgiving credit rules for first-time buyers. Gift funds can cover the down payment.",
    down: "3.5% with a 580 score or higher",
    credit: "Most flexible. Lower scores allowed, and more of your income can go to debts",
    insurance: "An upfront premium plus a monthly premium (MIP), usually for the life of the loan",
    ideal: "First-time buyers and anyone rebuilding credit",
  },
  {
    id: "jumbo",
    name: "Jumbo",
    figure: "10%",
    figureLabel: "typical minimum down",
    summary:
      "For loans above $832,750, the 2026 Volusia County limit. Oceanfront homes and high-value condos.",
    down: "Usually 10% to 20%",
    credit: "Strictest. Often a 700 score or higher, plus cash reserves after closing",
    insurance: "Varies by lender. Often none with 20% down",
    ideal: "Buyers of higher-priced homes with strong income and assets",
  },
  {
    id: "self-employed",
    name: "Self-Employed / DSCR",
    figure: "10%",
    figureLabel: "typical minimum down",
    summary:
      "Qualify on bank statements instead of tax returns, or on a rental's income (DSCR) instead of yours.",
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
        <div className="container-page hero">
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
                  href={`/pre-approve?loan=${program.id}`}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-2 py-7 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:py-8"
                >
                  <div className="col-start-2 row-start-1 text-right lg:col-span-2 lg:col-start-auto lg:row-start-auto lg:text-left">
                    <p className="display nums text-[clamp(2rem,4vw,3rem)] leading-none text-navy">
                      {program.figure}
                    </p>
                    <p className="mt-1 text-small text-muted">{program.figureLabel}</p>
                  </div>
                  <div className="contents lg:col-span-7 lg:block">
                    <h3 className="display col-start-1 row-start-1 min-w-0 self-center text-[1.75rem] leading-tight transition-colors duration-150 group-hover:text-terracotta-700">
                      {program.name}
                    </h3>
                    <p className="col-span-2 row-start-2 max-w-[52ch] lg:mt-2">{program.summary}</p>
                  </div>
                  <p className="col-span-2 row-start-3 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-[1.5px] underline-offset-4 transition-colors duration-150 group-hover:text-terracotta-700 lg:col-span-3 lg:row-start-auto lg:justify-end">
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
      <section className="section border-t border-line bg-sand-200">
        <div className="container-page">
          <h2 id="compare" className="display scroll-mt-24 text-h2">Side by side</h2>
          <p className="mt-4 max-w-[60ch] text-muted">
            Typical guidelines. Your exact terms depend on your credit,
            income and the property.
          </p>

          <p className="mt-6 text-small font-semibold text-navy lg:hidden">
            Swipe sideways to compare all five.
          </p>
          <div
            className="mt-3 overflow-x-auto rounded-panel border border-line bg-white lg:mt-10"
            tabIndex={0}
            role="region"
            aria-label="Loan comparison table"
          >
            <table className="w-full min-w-[60rem] table-fixed border-collapse text-left text-[0.9375rem] leading-snug">
              <caption className="sr-only">
                Loan programs compared by down payment, credit, mortgage
                insurance and ideal borrower
              </caption>
              <thead>
                <tr className="bg-navy text-sand">
                  <th scope="col" className="sticky-col sticky left-0 z-10 w-[8.5rem] bg-navy px-4 py-4 font-semibold lg:w-[16%] lg:px-5">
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
                  <tr key={program.id} id={`compare-${program.id}`} className="compare-row group scroll-mt-40 border-t border-line align-top transition-colors duration-150 hover:bg-sand-200">
                    <th scope="row" className="display sticky-col sticky left-0 z-10 bg-white px-4 py-4 text-lg font-medium text-navy transition-colors duration-150 group-hover:bg-sand-200 lg:px-5 lg:text-xl">
                      {program.name}
                    </th>
                    {columns.map((column) => (
                      <td key={column.key} className="nums px-5 py-4">
                        {program[column.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Coastal notes */}
      <section className="section border-b border-line bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="display text-h2">Florida &amp; Coastal Buyer Notes</h2>
            <p className="mt-4 text-lead">
              Three costs catch buyers off guard here. {site.name} puts all
              three on the table early in pre-approval.
            </p>
          </div>
          <ul className="lg:col-span-8">
            {coastalNotes.map((note) => (
              <li key={note.title} className="border-b border-line py-6 first:border-t">
                <h3 className="display text-h3">{note.title}</h3>
                <p className="mt-2 max-w-[58ch]">{note.body}</p>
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
