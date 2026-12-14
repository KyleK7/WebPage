"use client";

import { useState } from "react";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const downOptions = [0, 3, 3.5, 5, 10, 20];
const termOptions = [30, 20, 15];

export default function PaymentEstimator() {
  const [price, setPrice] = useState(350000);
  const [downPct, setDownPct] = useState(3.5);
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState(30);

  const down = Math.round((price * downPct) / 100);
  const loan = price - down;
  const annual = Number.parseFloat(rate);
  const validRate = Number.isFinite(annual) && annual >= 0 && annual <= 20;
  const monthlyRate = annual / 100 / 12;
  const n = years * 12;
  const payment = !validRate
    ? null
    : monthlyRate === 0
      ? loan / n
      : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));

  return (
    <div className="grid overflow-hidden rounded-panel md:grid-cols-12">
      <form
        className="grid gap-6 bg-white p-6 md:col-span-7 md:p-10"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="price" className="ui font-semibold">
              Home price
            </label>
            <output htmlFor="price" className="ui font-semibold tabular-nums">
              {dollars.format(price)}
            </output>
          </div>
          <input
            id="price"
            type="range"
            className="slider"
            min={100000}
            max={1500000}
            step={5000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

        <fieldset>
          <legend className="ui font-semibold">Down payment</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {downOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={downPct === option}
                onClick={() => setDownPct(option)}
                className="pill tabular-nums"
              >
                {option}%
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="rate" className="ui font-semibold">
              Interest rate, %
            </label>
            <input
              id="rate"
              inputMode="decimal"
              className="field mt-2"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              aria-describedby="rate-help"
              aria-invalid={!validRate}
            />
            <p id="rate-help" className="mt-2 text-small text-mangrove/70">
              {validRate
                ? "An example, not a quote. Type in the rate you were offered."
                : "Enter a rate between 0 and 20."}
            </p>
          </div>
          <fieldset>
            <legend className="ui font-semibold">Loan length</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {termOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={years === option}
                  onClick={() => setYears(option)}
                  className="pill tabular-nums"
                >
                  {option} years
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </form>

      <div
        className="flex flex-col justify-between gap-8 bg-mangrove p-6 text-salt md:col-span-5 md:p-10"
        aria-live="polite"
      >
        <div>
          <p className="ui text-salt/75">Estimated monthly payment</p>
          <p className="display mt-2 text-[clamp(3.5rem,8vw,6rem)] leading-[0.9] text-sun tabular-nums">
            {payment === null ? "—" : dollars.format(Math.round(payment))}
          </p>
        </div>
        <dl className="ui tabular-nums">
          <div className="flex justify-between gap-4 border-t-[1.5px] border-tide py-3">
            <dt className="text-salt/75">Cash down</dt>
            <dd className="font-semibold">{dollars.format(down)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t-[1.5px] border-tide py-3">
            <dt className="text-salt/75">Amount borrowed</dt>
            <dd className="font-semibold">{dollars.format(loan)}</dd>
          </div>
        </dl>
        <p className="text-small text-salt/75">
          Principal and interest only. Property taxes, homeowners insurance
          and any mortgage insurance add to the payment. This is an estimate,
          not a loan offer.
        </p>
      </div>
    </div>
  );
}
