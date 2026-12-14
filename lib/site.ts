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

/**
 * The address the site is served from, used for share previews, the sitemap
 * and robots.txt. Set NEXT_PUBLIC_SITE_URL once the domain is known.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** True once a real booking link replaces the placeholder. */
export const bookingIsLive = (site.calendlyUrl as string).startsWith("https://");

export const navLinks = [
  { label: "Loan Programs", href: "/loans" },
  { label: "Payment Calculator", href: "/#calculator" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/about" },
] as const;
