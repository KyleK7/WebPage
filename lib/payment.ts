/**
 * The monthly payment estimate, shared by the payment calculator and the
 * home page's lot drawing so both always show the same figure.
 */

// Yearly private mortgage insurance as a share of the loan. A mid-range
// example; the real figure depends on credit score and down payment.
export const PMI_RATE = 0.5;

export const terms = [
  { id: "fixed30", label: "30-yr fixed", years: 30 },
  { id: "fixed15", label: "15-yr fixed", years: 15 },
  { id: "va30", label: "VA 30-yr", years: 30 },
] as const;
export type TermId = (typeof terms)[number]["id"];

/** The example the calculator opens on, and returns to on reset. */
export const DEFAULTS = {
  price: 385000,
  downPct: 10,
  rate: 6.5,
  term: "fixed30" as TermId,
  withEscrow: true,
  taxRate: 1.5,
  insurance: 4200,
};

export type Scenario = typeof DEFAULTS;

export function estimate({ price, downPct, rate, term, withEscrow, taxRate, insurance }: Scenario) {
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
  return { down, loan, principalInterest, taxes, insuranceMonthly, hasPmi, pmi, total };
}
