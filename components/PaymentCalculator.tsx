"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { AnimatedNumber, EASE } from "@/components/Motion";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const PRICE = { min: 100000, max: 2000000, step: 5000 };
const DOWN_MAX = 60;
const RATE = { min: 2, max: 12, step: 0.125 };
// Yearly private mortgage insurance as a share of the loan. A mid-range
// example; the real figure depends on credit score and down payment.
const PMI_RATE = 0.5;
const formatUsd = (n: number) => usd.format(n);

const terms = [
  { id: "fixed30", label: "30-Yr Fixed", years: 30 },
  { id: "fixed15", label: "15-Yr Fixed", years: 15 },
  { id: "va30", label: "VA 30-Yr", years: 30 },
] as const;
type TermId = (typeof terms)[number]["id"];

// The example the calculator opens on, and returns to on reset.
const DEFAULTS = {
  price: 385000,
  downPct: 10,
  rate: 6.5,
  term: "fixed30" as TermId,
  withEscrow: true,
  taxRate: 1.5,
  insurance: 4200,
};

/**
 * A typed number box. While focused it shows exactly what was typed; a
 * value is only committed when it is inside the allowed range, and the box
 * snaps to the nearest allowed value on blur.
 */
function NumberField({
  id,
  value,
  onCommit,
  min,
  max,
  decimals = 0,
  prefix,
  suffix,
  describedBy,
  onNote,
}: {
  id: string;
  value: number;
  onCommit: (n: number) => void;
  min: number;
  max: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  describedBy?: string;
  /** Told when a typed value had to be changed, or null once it is fine. */
  onNote?: (message: string | null) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  // A click that focuses the box would otherwise drop the selection again.
  const selectOnMouseUp = useRef(false);
  const show = (n: number) =>
    `${prefix ?? ""}${n.toLocaleString("en-US", { maximumFractionDigits: decimals })}${suffix ?? ""}`;
  const shown =
    draft ??
    value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals,
    });
  const parse = (text: string) => Number.parseFloat(text.replace(/[^0-9.]/g, ""));

  return (
    <div className="relative w-[8.5rem] flex-none min-[400px]:w-[9.75rem]">
      {prefix && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-medium text-muted"
        >
          {prefix}
        </span>
      )}
      <input
        id={id}
        className="field nums text-right"
        style={{
          paddingLeft: prefix ? 28 : undefined,
          paddingRight: suffix ? 32 : undefined,
        }}
        inputMode={decimals > 0 ? "decimal" : "numeric"}
        autoComplete="off"
        aria-describedby={describedBy}
        value={shown}
        onFocus={(e) => {
          // Select the whole number so typing replaces it.
          selectOnMouseUp.current = true;
          e.currentTarget.select();
        }}
        onMouseUp={(e) => {
          if (!selectOnMouseUp.current) return;
          selectOnMouseUp.current = false;
          e.preventDefault();
          e.currentTarget.select();
        }}
        onChange={(e) => {
          selectOnMouseUp.current = false;
          setDraft(e.target.value);
          const n = parse(e.target.value);
          if (Number.isFinite(n) && n >= min && n <= max) {
            onCommit(n);
            onNote?.(null);
          }
        }}
        onBlur={() => {
          selectOnMouseUp.current = false;
          if (draft === null) return;
          const n = parse(draft);
          if (!Number.isFinite(n)) {
            if (draft.trim() !== "") onNote?.("That wasn\u2019t a number, so the last value was kept.");
          } else if (n < min || n > max) {
            onCommit(clamp(n, min, max));
            onNote?.(
              `Changed to ${show(clamp(n, min, max))}. This calculator covers ${show(min)} to ${show(max)}.`,
            );
          } else {
            onCommit(n);
            onNote?.(null);
          }
          setDraft(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
      />
      {suffix && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-medium text-muted"
        >
          {suffix}
        </span>
      )}
    </div>
  );
}

function Slider({
  labelledBy,
  value,
  onChange,
  min,
  max,
  step,
  valueText,
}: {
  labelledBy: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  valueText: string;
}) {
  const fill = ((clamp(value, min, max) - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      className="range"
      aria-labelledby={labelledBy}
      aria-valuetext={valueText}
      min={min}
      max={max}
      step={step}
      value={clamp(value, min, max)}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{ "--fill": `${fill}%` } as React.CSSProperties}
    />
  );
}

/** Says when a typed number was out of range and had to be changed. */
function FieldNote({ text }: { text?: string | null }) {
  return (
    <p aria-live="polite" className="text-small font-semibold text-terracotta-700 empty:hidden">
      {text}
    </p>
  );
}

type Part = { label: string; value: number; color: string; dot: string };

/** Donut of the monthly payment, with the total in the middle. */
function PaymentRing({ parts, total }: { parts: Part[]; total: number }) {
  const reduce = useReducedMotion();
  const sum = parts.reduce((acc, part) => acc + part.value, 0) || 1;
  const arcs = parts.map((part, i) => {
    const share = (part.value / sum) * 100;
    const start =
      (parts.slice(0, i).reduce((acc, before) => acc + before.value, 0) / sum) * 100;
    return { ...part, start, length: share > 1.6 ? share - 0.8 : share };
  });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[15rem]">
      <svg viewBox="0 0 120 120" aria-hidden="true" className="size-full -rotate-90">
        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-navy-700)" strokeWidth="9" />
        {arcs.map((arc) => (
          <motion.circle
            key={arc.label}
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke={arc.color}
            strokeWidth="9"
            pathLength={100}
            initial={false}
            animate={{
              strokeDasharray: `${arc.length} ${100 - arc.length}`,
              strokeDashoffset: -arc.start,
            }}
            transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-small font-medium text-sand/80">Estimated monthly</p>
        <AnimatedNumber
          value={total}
          format={formatUsd}
          className="figure mt-1 text-[clamp(2rem,8vw,2.5rem)] leading-none"
        />
      </div>
    </div>
  );
}

export default function PaymentCalculator() {
  const uid = useId();
  const [price, setPrice] = useState(DEFAULTS.price);
  const [downPct, setDownPct] = useState(DEFAULTS.downPct);
  const [downMode, setDownMode] = useState<"percent" | "dollars">("percent");
  const [rate, setRate] = useState(DEFAULTS.rate);
  const [term, setTerm] = useState<TermId>(DEFAULTS.term);
  const [withEscrow, setWithEscrow] = useState(true);
  const [taxRate, setTaxRate] = useState(DEFAULTS.taxRate);
  const [insurance, setInsurance] = useState(DEFAULTS.insurance);
  // The down payment in place before VA was chosen, restored on leaving VA.
  const downBeforeVa = useRef<number | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [resultsInView, setResultsInView] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [formInView, setFormInView] = useState(false);
  const [notes, setNotes] = useState<Record<string, string | null>>({});
  const noteFor = (key: string) => (message: string | null) =>
    setNotes((prev) => (prev[key] === message ? prev : { ...prev, [key]: message }));
  const changed =
    price !== DEFAULTS.price ||
    downPct !== DEFAULTS.downPct ||
    rate !== DEFAULTS.rate ||
    term !== DEFAULTS.term ||
    withEscrow !== DEFAULTS.withEscrow ||
    taxRate !== DEFAULTS.taxRate ||
    insurance !== DEFAULTS.insurance;
  function reset() {
    setPrice(DEFAULTS.price);
    setDownPct(DEFAULTS.downPct);
    setRate(DEFAULTS.rate);
    setTerm(DEFAULTS.term);
    setWithEscrow(DEFAULTS.withEscrow);
    setTaxRate(DEFAULTS.taxRate);
    setInsurance(DEFAULTS.insurance);
    setNotes({});
    downBeforeVa.current = null;
  }

  // While the controls fill the screen on a phone, the total bar takes the
  // place of the floating call / pre-approval bar instead of stacking on it.
  useEffect(() => {
    const node = formRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormInView(entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const totalBarShown = formInView && !resultsInView;
  useEffect(() => {
    document.body.toggleAttribute("data-calc-total", totalBarShown);
    return () => document.body.removeAttribute("data-calc-total");
  }, [totalBarShown]);

  useEffect(() => {
    const node = resultsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setResultsInView(entry.isIntersecting),
      { rootMargin: "0px 0px -72px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function chooseTerm(next: TermId) {
    if (next === "va30" && term !== "va30") {
      downBeforeVa.current = downPct;
      setDownPct(0);
    } else if (next !== "va30" && term === "va30" && downBeforeVa.current !== null) {
      if (downPct === 0) setDownPct(downBeforeVa.current);
      downBeforeVa.current = null;
    }
    setTerm(next);
  }

  const years = terms.find((t) => t.id === term)!.years;
  const down = Math.round((price * downPct) / 100);
  const loan = Math.max(0, price - down);
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const principalInterest =
    monthlyRate === 0
      ? loan / n
      : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));
  const taxes = withEscrow ? (price * taxRate) / 100 / 12 : 0;
  const insuranceMonthly = withEscrow ? insurance / 12 : 0;
  // PMI applies under 20% down, and never on a VA loan.
  const hasPmi = term !== "va30" && downPct < 20;
  const pmi = hasPmi ? (loan * PMI_RATE) / 100 / 12 : 0;
  const total = principalInterest + taxes + insuranceMonthly + pmi;

  const parts: Part[] = [
    { label: "Principal & interest", value: principalInterest, color: "var(--color-sand)", dot: "bg-sand" },
    ...(withEscrow
      ? [
          { label: "Property taxes", value: taxes, color: "var(--color-chart-tax)", dot: "bg-chart-tax" },
          { label: "Homeowners insurance", value: insuranceMonthly, color: "var(--color-chart-insurance)", dot: "bg-chart-insurance" },
        ]
      : []),
    { label: "Mortgage insurance (PMI)", value: pmi, color: "var(--color-chart-pmi)", dot: "bg-chart-pmi" },
  ];

  const scenario = new URLSearchParams({
    price: String(price),
    down: String(Math.round(downPct * 100) / 100),
    rate: String(rate),
    term,
    payment: String(Math.round(total)),
  }).toString();

  const ids = {
    price: `${uid}-price`,
    down: `${uid}-down`,
    rate: `${uid}-rate`,
    tax: `${uid}-tax`,
    ins: `${uid}-ins`,
    escrowHelp: `${uid}-escrow-help`,
    rateHelp: `${uid}-rate-help`,
  };

  return (
    <div className="nums grid overflow-clip rounded-panel border border-line lg:grid-cols-12">
      <form
        ref={formRef}
        className="grid gap-7 bg-white p-5 sm:p-8 lg:col-span-7"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Monthly payment calculator"
      >
        {/* Home price */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <label id={`${ids.price}-label`} htmlFor={ids.price} className="font-semibold text-navy">
              Home price
            </label>
            <NumberField
              id={ids.price}
              value={price}
              onCommit={setPrice}
              min={PRICE.min}
              max={PRICE.max}
              prefix="$"
              onNote={noteFor("price")}
            />
          </div>
          <Slider
            labelledBy={`${ids.price}-label`}
            value={price}
            onChange={setPrice}
            min={PRICE.min}
            max={PRICE.max}
            step={PRICE.step}
            valueText={usd.format(price)}
          />
          <FieldNote text={notes.price} />
        </div>

        {/* Down payment */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <label id={`${ids.down}-label`} htmlFor={ids.down} className="font-semibold text-navy">
              Down payment{" "}
              <span className="nums font-normal text-muted">
                (
                {downMode === "percent"
                  ? usd.format(down)
                  : `${(Math.round(downPct * 10) / 10).toFixed(1)}%`}
                )
              </span>
            </label>
            <div className="ml-auto flex items-center gap-2">
              <div
                role="group"
                aria-label="Enter down payment as"
                className="flex rounded-control border border-control bg-sand p-0.5"
              >
                <button
                  type="button"
                  className="segment min-w-11"
                  aria-pressed={downMode === "percent"}
                  onClick={() => setDownMode("percent")}
                >
                  <span aria-hidden="true">%</span>
                  <span className="sr-only">Percent</span>
                </button>
                <button
                  type="button"
                  className="segment min-w-11"
                  aria-pressed={downMode === "dollars"}
                  onClick={() => setDownMode("dollars")}
                >
                  <span aria-hidden="true">$</span>
                  <span className="sr-only">Dollars</span>
                </button>
              </div>
              {downMode === "percent" ? (
                <NumberField
                  key="percent"
                  id={ids.down}
                  value={Math.round(downPct * 100) / 100}
                  onCommit={setDownPct}
                  min={0}
                  max={DOWN_MAX}
                  decimals={2}
                  suffix="%"
                  onNote={noteFor("down")}
                />
              ) : (
                <NumberField
                  key="dollars"
                  id={ids.down}
                  value={down}
                  onCommit={(dollars) =>
                    setDownPct(clamp((dollars / price) * 100, 0, DOWN_MAX))
                  }
                  min={0}
                  max={Math.round((price * DOWN_MAX) / 100)}
                  prefix="$"
                  onNote={noteFor("down")}
                />
              )}
            </div>
          </div>
          <Slider
            labelledBy={`${ids.down}-label`}
            value={downPct}
            onChange={setDownPct}
            min={0}
            max={DOWN_MAX}
            step={0.5}
            valueText={`${downPct}% (${usd.format(down)})`}
          />
          <FieldNote text={notes.down} />
        </div>

        {/* Interest rate */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <label id={`${ids.rate}-label`} htmlFor={ids.rate} className="font-semibold text-navy">
              Interest rate
            </label>
            <NumberField
              id={ids.rate}
              value={rate}
              onCommit={setRate}
              min={RATE.min}
              max={RATE.max}
              decimals={3}
              suffix="%"
              describedBy={ids.rateHelp}
              onNote={noteFor("rate")}
            />
          </div>
          <Slider
            labelledBy={`${ids.rate}-label`}
            value={rate}
            onChange={setRate}
            min={RATE.min}
            max={RATE.max}
            step={RATE.step}
            valueText={`${rate}%`}
          />
          <FieldNote text={notes.rate} />
          <p id={ids.rateHelp} className="text-small text-muted">
            An example rate, not a quote. Enter the rate you were offered.
          </p>
        </div>

        {/* Loan term */}
        <fieldset>
          <legend className="font-semibold text-navy">Loan type and term</legend>
          <div className="mt-2 grid grid-cols-3 rounded-control border border-control bg-sand p-0.5">
            {terms.map((t) => (
              <button
                key={t.id}
                type="button"
                className="segment px-1"
                aria-pressed={term === t.id}
                onClick={() => chooseTerm(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {term === "va30" && (
            <p className="mt-2 text-small text-muted">
              VA loans allow $0 down with no monthly mortgage insurance, so
              the down payment is set to $0. The one-time VA funding fee is
              not included here.
            </p>
          )}
        </fieldset>

        {/* Taxes and insurance */}
        <div className="border-t border-line pt-6">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold text-navy">
            <input
              type="checkbox"
              className="size-5 flex-none accent-navy"
              checked={withEscrow}
              onChange={(e) => setWithEscrow(e.target.checked)}
              aria-describedby={ids.escrowHelp}
            />
            Add Florida property taxes and homeowners insurance
          </label>
          {withEscrow && (
            <div className="mt-4 grid gap-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={ids.tax}>Yearly property tax</label>
                <NumberField
                  id={ids.tax}
                  value={taxRate}
                  onCommit={setTaxRate}
                  min={0}
                  max={5}
                  decimals={2}
                  suffix="%"
                  onNote={noteFor("tax")}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={ids.ins}>Yearly insurance</label>
                <NumberField
                  id={ids.ins}
                  value={insurance}
                  onCommit={setInsurance}
                  min={0}
                  max={30000}
                  prefix="$"
                  onNote={noteFor("tax")}
                />
              </div>
              <FieldNote text={notes.tax} />
            </div>
          )}
          <p id={ids.escrowHelp} className="mt-3 text-small text-muted">
            Starting points for Volusia County, not quotes. Taxes depend on
            the city and your homestead exemption; insurance depends on the
            home&rsquo;s age, roof and distance from the coast. Flood
            insurance is separate.
          </p>
          {changed && (
            <button
              type="button"
              className="link mt-2 inline-flex min-h-11 items-center text-small font-semibold text-navy"
              onClick={reset}
            >
              Reset to the example numbers
            </button>
          )}
        </div>

        {/* Phones: keep the total in view while the sliders move. */}
        <div
          aria-hidden="true"
          className={`on-dark sticky bottom-0 -mx-5 -mb-5 flex items-center justify-between gap-4 bg-navy px-5 py-3 text-sand transition-opacity duration-150 sm:-mx-8 sm:-mb-8 sm:px-8 lg:hidden ${totalBarShown ? "" : "opacity-0"}`}
        >
          <span className="text-small font-medium text-sand/80">
            Estimated monthly payment
          </span>
          <AnimatedNumber value={total} format={formatUsd} className="figure text-2xl leading-none" />
        </div>
      </form>

      <div ref={resultsRef} className="on-dark bg-navy text-sand lg:col-span-5">
       <div className="flex flex-col gap-6 p-5 sm:p-8 lg:sticky lg:top-[92px]">
        <div>
          <PaymentRing parts={parts} total={total} />
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            Estimated monthly payment {usd.format(Math.round(total))}
          </p>
        </div>

        <dl className="nums border-t border-navy-700">
          {parts.map((part) => (
            <div
              key={part.label}
              className="flex items-center justify-between gap-4 border-b border-navy-700 py-2.5"
            >
              <dt className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`size-2.5 flex-none rounded-full ${part.dot}`} />
                {part.label}
              </dt>
              <dd className="font-semibold">
                <AnimatedNumber value={part.value} format={formatUsd} />
              </dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 border-b border-navy-700 py-2.5 text-small text-sand/80">
            <dt>Down payment</dt>
            <dd className="font-semibold">{usd.format(down)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5 text-small text-sand/80">
            <dt>Loan amount</dt>
            <dd className="font-semibold">{usd.format(loan)}</dd>
          </div>
        </dl>

        <div className="grid gap-4">
          <Link href={`/pre-approve?${scenario}`} className="btn btn-primary">
            Send Me This Scenario
          </Link>
          <p className="text-small text-sand/80">
            Opens the pre-approval form with these numbers filled in. An
            estimate, not a Loan Estimate or a commitment to lend.{" "}
            {hasPmi
              ? `PMI is estimated at ${PMI_RATE}% of the loan per year and depends on your credit score.`
              : term === "va30"
                ? "VA loans have no monthly mortgage insurance."
                : "With 20% or more down there is no PMI."}{" "}
            HOA dues and flood insurance are not included.
          </p>
        </div>
       </div>
      </div>
    </div>
  );
}
