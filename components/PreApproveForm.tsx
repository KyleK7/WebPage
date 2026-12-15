"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import Figure from "@/components/Figure";
import { site } from "@/lib/site";

const goals = ["Buying a home", "Refinancing", "Investment / DSCR property"];
const propertyTypes = ["Single-family home", "Condo/townhome", "Multi-family"];
const cities = [
  "Port Orange",
  "Daytona Beach",
  "New Smyrna Beach",
  "Ormond Beach",
  "DeLand",
  "Other FL",
];
const downPayments = ["0% VA", "3%–3.5%", "5%–10%", "20%+"];
const timelines = [
  "Under contract / making offers now",
  "1–3 months",
  "Just researching",
];
// Refinancing asks the same three things in a homeowner's words.
const refinanceGoals = ["Lower my rate or payment", "Take cash out", "Not sure yet"];
const refinanceTimelines = ["As soon as possible", "1–3 months", "Just researching"];
const STORAGE_KEY = "pre-approve-draft";

const PRICE = { min: 200000, max: 1500000, step: 25000 };
const stepTitles = [
  "What are you looking to do?",
  "What kind of property, and where?",
  "Price, down payment and timing",
  "Where should we send your next steps?",
];

type Answers = {
  goal: string;
  propertyType: string;
  city: string;
  price: number;
  downPayment: string;
  timeline: string;
  /** Numbers carried over from the payment calculator, if any. */
  scenario: string;
  name: string;
  phone: string;
  email: string;
};

const termLabels: Record<string, string> = {
  fixed30: "30-yr fixed",
  fixed15: "15-yr fixed",
  va30: "VA 30-yr",
};

const loanLabels: Record<string, string> = {
  conventional: "Conventional",
  va: "VA",
  fha: "FHA",
  jumbo: "Jumbo",
  "self-employed": "Self-employed / DSCR",
};

/** Reads a loan choice (`?loan=`) or a call request (`?call=`), or null. */
function readContext(search: string): Partial<Answers> | null {
  const params = new URLSearchParams(search);
  const loanId = params.get("loan") ?? "";
  const loan = loanLabels[loanId];
  const call = params.get("call") ?? "";
  if (params.get("goal") === "refinance") return { goal: "Refinancing" };
  if (loan) {
    return {
      scenario: `Interested in a ${loan} loan`,
      ...(loanId === "va" ? { downPayment: "0% VA" } : {}),
      ...(loanId === "fha" ? { downPayment: "3%–3.5%" } : {}),
    };
  }
  if (/^(Mon|Tue|Wed|Thu|Fri|Sat) \d{1,2}:\d{2} [AP]M$/.test(call)) {
    return { scenario: `Requested a 15-minute call: ${call.replace(" ", " at ")}` };
  }
  return null;
}

/** Turns the calculator's link into pre-filled answers, or null. */
function readScenario(search: string): Partial<Answers> | null {
  const params = new URLSearchParams(search);
  const price = Number(params.get("price"));
  const down = Number(params.get("down"));
  const rate = Number(params.get("rate"));
  const payment = Number(params.get("payment"));
  const term = termLabels[params.get("term") ?? ""];
  if (!params.has("price") || !term) return null;
  if (![price, down, rate, payment].every((n) => Number.isFinite(n) && n >= 0)) return null;
  if (price < 50000 || price > 5000000 || down > 100 || rate > 20) return null;

  const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
  return {
    goal: "Buying a home",
    price: Math.min(PRICE.max, Math.max(PRICE.min, Math.round(price / PRICE.step) * PRICE.step)),
    downPayment:
      term === "VA 30-yr" || down === 0
        ? "0% VA"
        : down < 5
          ? "3%–3.5%"
          : down < 20
            ? "5%–10%"
            : "20%+",
    scenario: `${dollars(price)} home, ${down}% down (${dollars((price * down) / 100)}), ${rate}% rate, ${term}, about ${dollars(payment)} a month`,
  };
}

const EMPTY: Answers = {
  goal: "",
  propertyType: "",
  city: "",
  price: 375000,
  downPayment: "",
  timeline: "",
  scenario: "",
  name: "",
  phone: "",
  email: "",
};

type Errors = Partial<Record<keyof Answers | "form", string>>;

const formatPrice = (price: number) =>
  price >= PRICE.max
    ? "$1.5M+"
    : price >= 1000000
      ? `$${(price / 1000000).toFixed(price % 100000 === 0 ? 1 : 3).replace(/0+$/, "").replace(/\.$/, "")}M`
      : `$${Math.round(price / 1000)}k`;

function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  columns = 1,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  columns?: 1 | 2;
}) {
  const errorId = `${name}-error`;
  const legendId = `${name}-legend`;
  return (
    <fieldset
      role="radiogroup"
      aria-labelledby={legendId}
      aria-required="true"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend id={legendId} className="font-semibold text-plat">{legend}</legend>
      <div className={`mt-3 grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span aria-hidden="true" className="choice-mark" />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-small font-semibold text-stake-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function TextField({
  label,
  name,
  type,
  autoComplete,
  inputMode,
  value,
  onChange,
  error,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete: string;
  inputMode?: "tel" | "email" | "text";
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-plat">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="field mt-2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-small font-semibold text-stake-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function PreApproveForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firstRender = useRef(true);
  const restoring = useRef(false);
  // Nothing is saved until the saved draft (if any) has been read back.
  const hydrated = useRef(false);
  const [restored, setRestored] = useState(false);
  const [errorTick, setErrorTick] = useState(0);
  const done = status === "done";
  const refinancing = answers.goal === "Refinancing";

  // Pick up where the visitor left off if the page reloads mid-way.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        // Arriving from the calculator's "Send me this scenario" button.
        const fromCalculator =
          readScenario(window.location.search) ?? readContext(window.location.search);
        if (fromCalculator) {
          setAnswers((prev) => ({ ...prev, ...fromCalculator }));
          window.history.replaceState(null, "", window.location.pathname);
          return;
        }
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
        if (saved?.answers && typeof saved.step === "number") {
          restoring.current = true;
          setAnswers((prev) => ({ ...prev, ...saved.answers }));
          setStep(Math.min(3, Math.max(0, saved.step)));
          if (saved.step > 0 || saved.answers.goal) setRestored(true);
        }
      } catch {
        // No saved draft, or storage is unavailable.
      } finally {
        hydrated.current = true;
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      if (done) sessionStorage.removeItem(STORAGE_KEY);
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, answers }));
    } catch {
      // Storage is unavailable; the form still works.
    }
  }, [step, answers, done]);

  // Move focus to the heading when the step changes or the request is sent.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (restoring.current) {
      restoring.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, done]);

  // After a failed check or a failed send, bring the first message into view.
  useEffect(() => {
    if (errorTick === 0) return;
    // Land on the first answer that needs fixing; its message is read with it.
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    const control =
      invalid?.tagName === "FIELDSET"
        ? invalid.querySelector<HTMLElement>("input:checked, input")
        : invalid;
    const first = control ?? formRef.current?.querySelector<HTMLElement>("[data-error]");
    first?.focus({ preventScroll: true });
    (invalid ?? first)?.scrollIntoView({ block: "center" });
  }, [errorTick]);

  function startOver() {
    setAnswers(EMPTY);
    setErrors({});
    setRestored(false);
    setStep(0);
  }

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }));
  };

  function validate(current: number): Errors {
    const e: Errors = {};
    if (current === 0 && !answers.goal) e.goal = "Choose one to continue.";
    if (current === 1) {
      if (!answers.propertyType) e.propertyType = "Choose a property type.";
      if (!answers.city) e.city = "Choose a city.";
    }
    if (current === 2) {
      if (!answers.downPayment)
        e.downPayment = refinancing ? "Choose a goal." : "Choose a down payment range.";
      if (!answers.timeline) e.timeline = "Choose a timeline.";
    }
    if (current === 3) {
      if (answers.name.trim().length < 2) e.name = "Enter your full name.";
      if (answers.phone.replace(/\D/g, "").length < 10)
        e.phone = "Enter a 10-digit phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim()))
        e.email = "Enter an email address, like name@example.com.";
    }
    return e;
  }

  async function next() {
    const found = validate(step);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setErrorTick((t) => t + 1);
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/pre-approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({
        form: `Your request didn't send. Try again, or call or text ${site.phone}.`,
      });
      setErrorTick((t) => t + 1);
    }
  }

  if (status === "done") {
    const firstName = answers.name.trim().split(/\s+/)[0];
    return (
      <div className="panel border border-line bg-white text-center">
        <span
          aria-hidden="true"
          className="mx-auto flex size-14 items-center justify-center rounded-full bg-field-100 text-field"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.500 4.500L19 7.500" />
          </svg>
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="display mt-5 text-h2 outline-none">
          Request sent, {firstName}.
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-lead">
          {site.name} will follow up directly by phone or email to go over
          your numbers and next steps.
        </p>
        <dl className="nums mx-auto mt-8 max-w-md border-y border-line py-2 text-left">
          {[
            ["Goal", answers.goal],
            ["Property", `${answers.propertyType}, ${answers.city}`],
            [refinancing ? "Home value" : "Price", formatPrice(answers.price)],
            ["Timing", answers.timeline],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 py-2">
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-semibold text-plat">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto mt-6 max-w-md rounded-control bg-film-200 p-5">
          <p className="font-semibold text-plat">
            Need an offer letter today?
          </p>
          <p className="mt-1">Call or text and say you&rsquo;re making an offer.</p>
          <a href={site.phoneHref} className="btn btn-primary nums mt-4 w-full">
            Call or text {site.phone}
          </a>
        </div>
        <p className="mt-6">
          <Link href="/loans" className="link inline-flex min-h-11 items-center text-plat">
            Compare loan programs while you wait
          </Link>
        </p>
      </div>
    );
  }

  const fill = ((answers.price - PRICE.min) / (PRICE.max - PRICE.min)) * 100;

  return (
    <form
      ref={formRef}
      noValidate
      className="panel border border-line bg-white"
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4 text-small font-semibold">
          <p className="nums text-plat">Step {step + 1} of 4</p>
          {step === 0 && !answers.goal ? (
            <p className="text-muted">About 3 minutes</p>
          ) : (
            <button
              type="button"
              className="link -my-3 inline-flex min-h-11 items-center text-plat"
              onClick={startOver}
            >
              Start over
            </button>
          )}
        </div>
        <div
          role="progressbar"
          aria-label="Pre-approval progress"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={step + 1}
          aria-valuetext={`Step ${step + 1} of 4`}
          className="mt-3 h-2 overflow-hidden rounded-full bg-film-200"
        >
          <div
            className="h-full rounded-full bg-field transition-[width] duration-200"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>
      </div>

      {restored && (
        <p role="status" className="mt-6 rounded-control bg-film-200 px-4 py-3 text-small text-plat">
          We kept the answers you gave earlier. Carry on from here, or start
          over.
        </p>
      )}

      {answers.scenario && (
        <div className="mt-6 rounded-control bg-field-100 px-4 py-3">
          <p className="text-small font-semibold text-plat">
            Attached to your request
          </p>
          <p className="nums mt-1 text-small">{answers.scenario}</p>
          <button
            type="button"
            className="link mt-1 inline-flex min-h-11 items-center text-small text-plat"
            onClick={() => setAnswers((prev) => ({ ...prev, scenario: "" }))}
          >
            Remove this
          </button>
        </div>
      )}

      <h2 ref={headingRef} tabIndex={-1} className="display mt-8 text-h2 outline-none">
        {step === 2 && refinancing
          ? "Home value, goal and timing"
          : stepTitles[step]}
      </h2>

      <div className="mt-8 grid gap-8">
        {step === 0 && (
          <ChoiceGroup
            legend="Your goal"
            name="goal"
            options={goals}
            value={answers.goal}
            onChange={(v) => {
              if ((v === "Refinancing") !== refinancing) {
                setAnswers((prev) => ({ ...prev, downPayment: "", timeline: "" }));
              }
              set("goal", v);
            }}
            error={errors.goal}
          />
        )}

        {step === 1 && (
          <>
            <ChoiceGroup
              legend="Property type"
              name="propertyType"
              options={propertyTypes}
              value={answers.propertyType}
              onChange={(v) => set("propertyType", v)}
              error={errors.propertyType}
            />
            {answers.propertyType === "Condo/townhome" && (
              <p className="-mt-4 rounded-control bg-field-100 px-4 py-3 text-small text-plat">
                We verify Florida condo/HOA and flood requirements early, so
                there are no surprises after you&rsquo;re under contract.
              </p>
            )}
            <ChoiceGroup
              legend="Target city"
              name="city"
              options={cities}
              value={answers.city}
              onChange={(v) => set("city", v)}
              error={errors.city}
              columns={2}
            />
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="price" className="font-semibold text-plat">
                  {refinancing ? "Estimated home value" : "Estimated purchase price"}
                </label>
                <output
                  htmlFor="price"
                  className="figure min-w-[7ch] text-right text-[1.625rem] leading-none text-plat"
                >
                  <Figure text={formatPrice(answers.price)} />
                </output>
              </div>
              <input
                id="price"
                type="range"
                className="range mt-2"
                min={PRICE.min}
                max={PRICE.max}
                step={PRICE.step}
                value={answers.price}
                aria-valuetext={formatPrice(answers.price)}
                onChange={(e) => set("price", Number(e.target.value))}
                style={{ "--fill": `${fill}%` } as React.CSSProperties}
              />
              <div className="nums flex justify-between text-small text-muted">
                <span>$200k</span>
                <span>$1.5M+</span>
              </div>
            </div>
            <ChoiceGroup
              legend={refinancing ? "What do you want from the refinance?" : "Target down payment"}
              name="downPayment"
              options={refinancing ? refinanceGoals : downPayments}
              value={answers.downPayment}
              onChange={(v) => set("downPayment", v)}
              error={errors.downPayment}
              columns={2}
            />
            <ChoiceGroup
              legend={refinancing ? "Timeline" : "Buying timeline"}
              name="timeline"
              options={refinancing ? refinanceTimelines : timelines}
              value={answers.timeline}
              onChange={(v) => set("timeline", v)}
              error={errors.timeline}
            />
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <p className="font-semibold text-plat">Your answers</p>
              <dl className="nums mt-2 border-y border-line">
                {(
                  [
                    ["Goal", answers.goal, 0],
                    ["Property", `${answers.propertyType}, ${answers.city}`, 1],
                    [
                      refinancing ? "Value and timing" : "Budget and timing",
                      `${formatPrice(answers.price)}, ${refinancing ? answers.downPayment : answers.downPayment === "0% VA" ? "0% down (VA)" : `${answers.downPayment} down`}, ${answers.timeline}`,
                      2,
                    ],
                  ] as const
                ).map(([label, value, target]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 border-b border-line last:border-b-0"
                  >
                    <div className="min-w-0 py-2">
                      <dt className="text-small text-muted">{label}</dt>
                      <dd className="font-semibold text-plat">{value}</dd>
                    </div>
                    <button
                      type="button"
                      className="link inline-flex min-h-11 flex-none items-center text-small text-plat"
                      onClick={() => {
                        setErrors({});
                        setStep(target);
                      }}
                    >
                      Change<span className="sr-only"> {label.toLowerCase()}</span>
                    </button>
                  </div>
                ))}
              </dl>
            </div>
            <TextField
              label="Full name"
              name="name"
              type="text"
              autoComplete="name"
              value={answers.name}
              onChange={(v) => set("name", v)}
              error={errors.name}
            />
            <TextField
              label="Phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={answers.phone}
              onChange={(v) => set("phone", v)}
              error={errors.phone}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={answers.email}
              onChange={(v) => set("email", v)}
              error={errors.email}
            />
            <p className="flex items-start gap-3 rounded-control bg-field-100 px-4 py-3 text-small font-semibold text-plat">
              <svg aria-hidden="true" className="mt-0.5 flex-none text-field" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6l7-3Z" />
                <path d="M9 12l2.200 2.200L15 10.500" />
              </svg>
              <span>
                <span className="block sm:inline">
                  No hard credit pull required to start
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  {" "}
                  &bull;{" "}
                </span>
                <span className="block sm:inline">
                  Direct follow-up from {site.name}
                </span>
              </span>
            </p>
          </>
        )}
      </div>

      {errors.form && (
        <p role="alert" data-error tabIndex={-1} className="mt-6 rounded-control border border-stake-700 px-4 py-3 font-semibold text-stake-700">
          {errors.form}
        </p>
      )}

      {step === 3 && (
        <p className="mt-6 text-small text-muted">
          By sending this request you agree that {site.name} may contact you
          by phone, text or email about your home loan.
        </p>
      )}

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          className={`btn btn-secondary ${step === 0 ? "hidden sm:invisible sm:inline-flex" : ""}`}
          onClick={() => {
            setErrors({});
            setStep(Math.max(0, step - 1));
          }}
          disabled={status === "sending"}
          aria-hidden={step === 0}
          tabIndex={step === 0 ? -1 : undefined}
        >
          Back
        </button>
        <button type="submit" className="btn btn-primary sm:min-w-48" disabled={status === "sending"} aria-busy={status === "sending"}>
          {step < 3 ? "Next" : status === "sending" ? "Sending…" : "Send my request"}
        </button>
      </div>
    </form>
  );
}
