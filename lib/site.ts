/**
 * Brand details. Replace the remaining bracketed placeholders before launch
 * (see DESIGN.md for the full list).
 */
export const site = {
  name: "Kyle Kling",
  firstName: "Kyle",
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

/** True once a real booking link replaces the placeholder. */
export const bookingIsLive = (site.calendlyUrl as string).startsWith("https://");

export const navLinks = [
  { label: "Loan Programs", href: "/loans" },
  { label: "Payment Calculator", href: "/#calculator" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/about" },
] as const;
