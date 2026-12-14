/**
 * Everything specific to the business lives here.
 *
 * Values in [square brackets] are placeholders and show on the page exactly
 * as written, so nothing unfinished can be mistaken for real information.
 * Replace every one before the site goes live. Licence numbers and client
 * reviews must be real.
 */

export type Review = { quote: string; name: string };

export const site = {
  name: "[Business name]",
  /** One sentence: what you are and where. Shown under the hero headline. */
  intro:
    "[Business name] is a mortgage brokerage in [city, state]. Tell us your situation and we'll show you the loan, the cash you need and the monthly payment before you make an offer.",
  serviceArea: "Serving [your towns and counties].",

  phone: "[Phone number]",
  /** e.g. "tel:+13865550100". Leave "#contact" until you have a number. */
  phoneHref: "#contact",
  email: "[Email address]",
  /** e.g. "mailto:you@example.com" */
  emailHref: "#contact",
  addressLines: ["[Street address]", "[City, state, ZIP]"],

  /** Where "Start my application" goes: your online application link. */
  applyHref: "#contact",

  companyNmls: "[Company NMLS #]",
  loanOfficerNmls: "[Loan officer NMLS #]",

  /** The first review is shown large. Use your own clients' words, unedited. */
  reviews: [
    {
      quote:
        "[Your best client review goes here. A longer one works well in this spot: what the client was worried about, what you did, and how it ended.]",
      name: "[Client name]",
    },
    { quote: "[Short client review]", name: "[Client name]" },
    { quote: "[Short client review]", name: "[Client name]" },
    { quote: "[Short client review]", name: "[Client name]" },
  ] as Review[],

  /** Links to your profiles on review sites. Empty hides the row. */
  reviewSites: [] as { label: string; href: string }[],
};
