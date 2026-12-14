"use client";

import Link from "next/link";
import { useId, useState } from "react";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const PRICE = { min: 100000, max: 1500000, step: 5000 };
const RATE = { min: 2, max: 12, step: 0.125 };

const terms = [
  { id: "fixed30", label: "30-Yr Fixed", years: 30 },
  { id: "fixed15", label: "15-Yr Fixed", years: 15 },
  { id: "va30", label: "VA 30-Yr", years: 30 },
] as const;
type TermId = (typeof terms)[number]["id"];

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
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown =
    draft ??
    value.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals,
    });
  const parse = (text: string) => Number.parseFloat(text.replace(/[^0-9.]/g, ""));

  return (
    <div className="relative w-[9.5rem] flex-none">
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
          setDraft(String(value));
          e.currentTarget.select();
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = parse(e.target.value);
          if (Number.isFinite(n) && n >= min && n <= max) onCommit(n);
        }}
        onBlur={() => {
          const n = parse(draft ?? "");
          if (Number.isFinite(n)) onCommit(clamp(n, min, max));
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

export default function PaymentCalculator() {
  const uid = useId();
  const [price, setPrice] = useState(385000);
  const [downPct, setDownPct] = useState(10);
  const [downMode, setDownMode] = useState<"percent" | "dollars">("percent");
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState<TermId>("fixed30");
  const [withEscrow, setWithEscrow] = useState(true);
  const [taxRate, setTaxRate] = useState(1.5);
  const [insurance, setInsurance] = useState(4200);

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
  const total = principalInterest + taxes + insuranceMonthly;

  const parts = [
    { label: "Principal & interest", value: principalInterest, color: "bg-sand" },
    ...(withEscrow
      ? [
          { label: "Property taxes", value: taxes, color: "bg-[#7cc4c1]" },
          { label: "Homeowners insurance", value: insuranceMonthly, color: "bg-[#f0a070]" },
        ]
      : []),
  ];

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
    <div className="grid overflow-clip rounded-panel border border-line lg:grid-cols-12">
      <form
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
              max={3000000}
              prefix="$"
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
        </div>

        {/* Down payment */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <label id={`${ids.down}-label`} htmlFor={ids.down} className="font-semibold text-navy">
              Down payment
            </label>
            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Enter down payment as"
                className="flex rounded-control border border-line bg-sand p-0.5"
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
                  max={90}
                  decimals={2}
                  suffix="%"
                />
              ) : (
                <NumberField
                  key="dollars"
                  id={ids.down}
                  value={down}
                  onCommit={(dollars) =>
                    setDownPct(clamp((dollars / price) * 100, 0, 90))
                  }
                  min={0}
                  max={Math.round(price * 0.9)}
                  prefix="$"
                />
              )}
            </div>
          </div>
          <Slider
            labelledBy={`${ids.down}-label`}
            value={downPct}
            onChange={setDownPct}
            min={0}
            max={50}
            step={0.5}
            valueText={`${downPct}% (${usd.format(down)})`}
          />
          <p className="nums text-small text-muted">
            {downMode === "percent"
              ? `${usd.format(down)} down`
              : `${(Math.round(downPct * 10) / 10).toFixed(1)}% of the price`}
          </p>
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
              min={0}
              max={15}
              decimals={3}
              suffix="%"
              describedBy={ids.rateHelp}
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
          <p id={ids.rateHelp} className="text-small text-muted">
            An example rate, not a quote. Enter the rate you were offered.
          </p>
        </div>

        {/* Loan term */}
        <fieldset>
          <legend className="font-semibold text-navy">Loan term</legend>
          <div className="mt-2 grid grid-cols-3 rounded-control border border-line bg-sand p-0.5">
            {terms.map((t) => (
              <button
                key={t.id}
                type="button"
                className="segment px-1"
                aria-pressed={term === t.id}
                onClick={() => {
                  setTerm(t.id);
                  if (t.id === "va30") setDownPct(0);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          {term === "va30" && (
            <p className="mt-2 text-small text-muted">
              VA loans allow $0 down with no monthly mortgage insurance. The
              one-time VA funding fee is not included here.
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
                <label htmlFor={ids.tax}>Property tax, per year</label>
                <NumberField
                  id={ids.tax}
                  value={taxRate}
                  onCommit={setTaxRate}
                  min={0}
                  max={5}
                  decimals={2}
                  suffix="%"
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={ids.ins}>Homeowners insurance, per year</label>
                <NumberField
                  id={ids.ins}
                  value={insurance}
                  onCommit={setInsurance}
                  min={0}
                  max={30000}
                  prefix="$"
                />
              </div>
            </div>
          )}
          <p id={ids.escrowHelp} className="mt-3 text-small text-muted">
            Starting points for Volusia County, not quotes. Taxes depend on
            the city and your homestead exemption; insurance depends on the
            home&rsquo;s age, roof and distance from the coast. Flood
            insurance is separate.
          </p>
        </div>

        {/* Phones: keep the total in view while the sliders move. */}
        <div
          aria-hidden="true"
          className="on-dark sticky bottom-0 -mx-5 -mb-5 flex items-center justify-between gap-4 bg-navy px-5 py-3 text-sand sm:-mx-8 sm:-mb-8 sm:px-8 lg:hidden"
        >
          <span className="text-small font-medium text-sand/80">
            Estimated monthly payment
          </span>
          <span className="display nums text-2xl leading-none">
            {usd.format(Math.round(total))}
          </span>
        </div>
      </form>

      <div className="on-dark flex flex-col gap-8 bg-navy p-5 text-sand sm:p-8 lg:col-span-5">
        <div aria-live="polite" aria-atomic="true">
          <p className="font-medium text-sand/80">Estimated monthly payment</p>
          <p className="display nums mt-1 text-[clamp(3rem,7vw,4.5rem)] leading-none">
            {usd.format(Math.round(total))}
          </p>
        </div>

        <div>
          <div
            aria-hidden="true"
            className="flex h-3 gap-0.5 overflow-hidden rounded-full"
          >
            {parts.map((part) => (
              <div
                key={part.label}
                className={part.color}
                style={{ flexGrow: Math.max(part.value, 1), flexBasis: 0 }}
              />
            ))}
          </div>
          <dl className="nums mt-4">
            {parts.map((part) => (
              <div
                key={part.label}
                className="flex items-center justify-between gap-4 border-b border-navy-700 py-3"
              >
                <dt className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`size-2.5 flex-none rounded-full ${part.color}`}
                  />
                  {part.label}
                </dt>
                <dd className="font-semibold">{usd.format(Math.round(part.value))}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 border-b border-navy-700 py-3 text-sand/80">
              <dt>Down payment</dt>
              <dd className="font-semibold">{usd.format(down)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3 text-sand/80">
              <dt>Loan amount</dt>
              <dd className="font-semibold">{usd.format(loan)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-auto grid gap-4">
          <Link href="/pre-approve" className="btn btn-primary">
            Get Pre-Approved
          </Link>
          <p className="text-small text-sand/80">
            An estimate, not a Loan Estimate or a commitment to lend.
            Mortgage insurance, HOA dues and flood insurance are not
            included.
          </p>
        </div>
      </div>
    </div>
  );
}
