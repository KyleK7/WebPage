"use client";

import { useRef, useState } from "react";

import { site } from "@/lib/site";

type Program = {
  id: string;
  situation: string;
  loan: string;
  figure: string;
  figureLabel: string;
  summary: string;
  facts: string[];
};

// General programme rules, not any one lender's terms. Check each line
// against what your own lenders offer before launch.
const programs: Program[] = [
  {
    id: "fha",
    situation: "It's my first home",
    loan: "FHA loan",
    figure: "3.5%",
    figureLabel: "minimum down payment",
    summary:
      "Made for buyers without a long credit history or a big savings account. The credit rules are looser than most loans.",
    facts: [
      "Lower credit scores and higher debt-to-income ratios are allowed",
      "A gift from family can cover the down payment",
      "The seller can pay up to 6% of the price toward your costs",
    ],
  },
  {
    id: "va",
    situation: "I served",
    loan: "VA loan",
    figure: "0%",
    figureLabel: "down payment",
    summary:
      "For veterans, reservists and active duty. Finance the whole purchase, with no monthly mortgage insurance.",
    facts: [
      "The VA funding fee can be rolled into the loan",
      "The fee is waived for veterans with a service-connected disability",
      "With full entitlement, the VA sets no cap on the loan amount",
    ],
  },
  {
    id: "conventional",
    situation: "I have good credit",
    loan: "Conventional loan",
    figure: "3%",
    figureLabel: "minimum down payment",
    summary:
      "The most flexible loan: a primary home, a second home or an investment property.",
    facts: [
      "Up to $832,750 in most areas for 2026",
      "The down payment on a primary home can be a gift",
      "Put 20% down and there's no mortgage insurance",
    ],
  },
  {
    id: "condo",
    situation: "I'm buying a condo",
    loan: "Condo loan",
    figure: "2",
    figureLabel: "approvals: you and the building",
    summary:
      "A condo loan reviews the building as well as the buyer. Most condo deals that fall apart fail on the building, so we check it first.",
    facts: [
      "The lender looks at the association's budget, insurance and reserves",
      "A larger down payment can qualify for a lighter review",
      "FHA and VA loans need the building on their approved lists",
    ],
  },
  {
    id: "self-employed",
    situation: "I work for myself",
    loan: "Bank statement loan",
    figure: "0",
    figureLabel: "tax returns needed",
    summary:
      "Qualify on 12 to 24 months of deposits instead of the income on your tax returns.",
    facts: [
      "Most lenders want two years of self-employment",
      "Business deposits count at a reduced share to allow for expenses",
      "Rates run higher than on a standard loan",
    ],
  },
  {
    id: "construction",
    situation: "I'm building",
    loan: "One-close construction loan",
    figure: "1",
    figureLabel: "closing, not two",
    summary:
      "One loan covers the build and the finished home, so you pay closing costs once.",
    facts: [
      "Interest-only payments while the home is being built",
      "The builder is paid in stages as work is inspected",
      "It becomes a regular mortgage when the home is finished",
    ],
  },
  {
    id: "usda",
    situation: "I'm buying out of town",
    loan: "USDA loan",
    figure: "0%",
    figureLabel: "down payment",
    summary:
      "Full financing for homes in USDA-eligible rural and small-town areas.",
    facts: [
      "The home must be in an eligible area. We'll check the address",
      "Household income limits apply",
      "For a primary home only",
    ],
  },
  {
    id: "jumbo",
    situation: "It's over $832,750",
    loan: "Jumbo loan",
    figure: "$832K",
    figureLabel: "where jumbo loans start in most areas",
    summary:
      "For loans above the 2026 conventional limit. Each lender sets its own rules, so shopping matters most here.",
    facts: [
      "Expect a larger down payment than a conventional loan",
      "Lenders want to see cash reserves after closing",
      "Fixed-rate and adjustable-rate options",
    ],
  },
];

export default function ProgramFinder() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const program = programs[active];

  function onKeyDown(event: React.KeyboardEvent) {
    const last = programs.length - 1;
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Your situation"
        className="flex flex-wrap gap-2"
        onKeyDown={onKeyDown}
      >
        {programs.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={i === active}
            aria-controls="program-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="pill"
          >
            {p.situation}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="program-panel"
        aria-labelledby={`tab-${program.id}`}
        tabIndex={0}
        className="mt-8 grid overflow-hidden rounded-panel md:grid-cols-12"
      >
        <div className="flex flex-col justify-between gap-8 bg-mangrove p-6 text-salt md:col-span-5 md:p-10">
          <p className="ui text-salt/75">{program.loan}</p>
          <div>
            <p className="display text-[clamp(5rem,13vw,10rem)] leading-[0.82] text-port">
              {program.figure}
            </p>
            <p className="ui mt-3 text-lead font-semibold">
              {program.figureLabel}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 md:col-span-7 md:p-10">
          <p className="max-w-[46ch] text-lead">{program.summary}</p>
          <ul className="mt-6">
            {program.facts.map((fact) => (
              <li
                key={fact}
                className="border-t-[1.5px] border-mangrove/15 py-3"
              >
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a className="btn btn-primary" href={site.applyHref}>
              Start my application
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
