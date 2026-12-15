"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useId, useRef, useState } from "react";

import { EASE } from "@/components/Motion";

const programs = [
  {
    id: "conventional",
    tab: "Conventional",
    name: "Conventional loans",
    line: "Best for strong credit & primary or second homes",
    detail:
      "As little as 3% down on a primary home, and mortgage insurance that comes off once you've built enough equity.",
    figure: "3%",
    figureLabel: "minimum down",
    href: "/loans#compare-conventional",
    apply: "/pre-approve?loan=conventional",
  },
  {
    id: "va",
    tab: "VA",
    name: "VA home loans",
    line: "$0 down & zero PMI for our Volusia County veterans & military families",
    detail:
      "Earned by service. Finance the full price with no monthly mortgage insurance, for veterans, active duty and eligible surviving spouses.",
    figure: "0%",
    figureLabel: "minimum down",
    href: "/loans#compare-va",
    apply: "/pre-approve?loan=va",
  },
  {
    id: "fha",
    tab: "FHA",
    name: "FHA loans",
    line: "Flexible credit guidelines & 3.5% down for first-time buyers",
    detail:
      "A government-insured loan with forgiving credit rules. Gift funds can cover the down payment.",
    figure: "3.5%",
    figureLabel: "minimum down",
    href: "/loans#compare-fha",
    apply: "/pre-approve?loan=fha",
  },
  {
    id: "self-employed",
    tab: "Self-employed & DSCR",
    name: "Self-employed & DSCR",
    line: "Bank-statement & rental cash-flow loans for business owners & investors",
    detail:
      "Qualify on bank statements instead of tax returns, or on the rent a property earns compared with its payment.",
    figure: "10%",
    figureLabel: "typical minimum down",
    href: "/loans#compare-self-employed",
    apply: "/pre-approve?loan=self-employed",
  },
  {
    id: "refinance",
    tab: "Refinance & equity",
    name: "Refinance & equity",
    line: "Rate-and-term or cash-out strategies",
    detail:
      "Change your rate or term, or turn some of your home's equity into cash. We compare the new payment and the closing costs against what you have now.",
    figure: null,
    figureLabel: null,
    href: null,
    apply: "/pre-approve?goal=refinance",
  },
];

export default function ProgramTabs() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const program = programs[active];

  function onKeyDown(event: React.KeyboardEvent) {
    const last = programs.length - 1;
    let next = active;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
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
        aria-label="Loan programs"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        onKeyDown={onKeyDown}
      >
        {programs.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={(event) => {
                setActive(i);
                event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
              className={`relative min-h-11 flex-none whitespace-nowrap rounded-control border px-5 font-semibold transition-colors duration-200 ${
                selected
                  ? "border-plat text-film"
                  : "border-control bg-white text-plat hover:border-plat"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={`${uid}-pill`}
                  aria-hidden="true"
                  className="absolute -inset-px rounded-control bg-plat"
                  transition={{ duration: reduce ? 0 : 0.26, ease: EASE }}
                />
              )}
              <span className="relative">{item.tab}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${program.id}`}
        tabIndex={0}
        className="panel mt-6 min-h-[17rem] border border-line bg-white sm:min-h-[14rem]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={program.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
          >
            <div>
              <h3 className="display text-[1.75rem] leading-tight">{program.name}</h3>
              <p className="mt-2 text-lead text-plat">{program.line}</p>
              <p className="mt-3 max-w-[58ch]">{program.detail}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <Link href={program.apply} className="btn btn-plat">
                  {program.href ? "Get pre-approved" : "Start a refinance"}
                </Link>
                {program.href && (
                  <Link
                    href={program.href}
                    className="link inline-flex min-h-11 items-center text-plat"
                  >
                    See {program.tab} in the comparison
                  </Link>
                )}
              </div>
            </div>
            {program.figure && (
              <p className="border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <span className="display nums block text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-plat">
                  {program.figure}
                </span>
                <span className="mt-2 block text-small text-muted">
                  {program.figureLabel}
                </span>
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
