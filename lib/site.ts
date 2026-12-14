/**
 * Brand placeholders. Search-and-replace the bracketed strings across the
 * project before launch (see DESIGN.md for the full list).
 */
export const site = {
  name: "[LOAN_OFFICER_NAME]",
  title: "Senior Mortgage Loan Officer",
  lender: "[LENDER_NAME]",
  nmls: "NMLS #[INDIVIDUAL_NMLS]",
  companyNmls: "Company NMLS #[COMPANY_NMLS]",
  phone: "[PHONE_NUMBER]",
  phoneHref: "tel:[PHONE_NUMBER]",
  smsHref: "sms:[PHONE_NUMBER]",
  email: "[EMAIL_ADDRESS]",
  emailHref: "mailto:[EMAIL_ADDRESS]",
  licensedStates: "[LICENSED_STATES]",
  market: "Port Orange & Volusia County, FL",
  calendlyUrl: "[CALENDLY_URL]",
  nmlsConsumerAccess: "https://www.nmlsconsumeraccess.org",
} as const;

export const navLinks = [
  { label: "Loan Programs", href: "/loans" },
  { label: "Payment Calculator", href: "/#calculator" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/about" },
] as const;
