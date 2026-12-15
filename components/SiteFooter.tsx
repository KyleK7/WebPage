import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { navLinks, site } from "@/lib/site";

export function EqualHousingMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 44"
      role="img"
      aria-label="Equal Housing Lender"
      fill="currentColor"
    >
      <path d="M24 2 2 15v6h4v21h36V21h4v-6L24 2Zm12 34H12V17.500L24 10.400l12 7.100V36Z" />
      <rect x="17" y="20" width="14" height="4.500" />
      <rect x="17" y="27.500" width="14" height="4.500" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-plat pb-24 text-film md:pb-0">
      <div className="container-page section">
        <div className="grid gap-12 lg:grid-cols-12">
          <address className="not-italic lg:col-span-5">
            <p className="display text-h3">{site.name}</p>
            <p className="mt-1 text-film/80">
              {site.title}, {site.lender}
            </p>
            <ul className="mt-6 grid gap-1">
              <li>
                <a className="link nums inline-flex min-h-11 items-center" href={site.phoneHref}>
                  Call or text {site.phone}
                </a>
              </li>
              <li>
                <a
                  className="link inline-flex min-h-11 items-center break-words"
                  href={site.emailHref}
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-film/80">
              Serving {site.market}. Licensed in {site.licensedStates}.
            </p>
          </address>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="grid gap-1 font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pre-approve"
                  className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
                >
                  Get pre-approved
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <EqualHousingMark className="h-12 w-auto flex-none" />
              <p className="font-semibold leading-snug">
                Equal Housing
                <br />
                Lender
              </p>
            </div>
            <ul className="nums mt-6 grid gap-1 font-semibold">
              <li>{site.nmls}</li>
              <li>{site.companyNmls}</li>
            </ul>
            <p className="mt-3">
              <a
                className="link inline-flex min-h-11 items-center gap-1"
                href={site.nmlsConsumerAccess}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify on NMLS Consumer Access
                <ArrowUpRight aria-hidden="true" className="size-4 flex-none" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 grid max-w-[72ch] gap-3 border-t border-plat-700 pt-8 text-small text-film/80">
          <p>
            {site.name}, {site.nmls}, is a mortgage loan originator with{" "}
            {site.lender}, {site.companyNmls}. {site.lender} is licensed to
            originate mortgage loans in Florida under Chapter 494, Florida
            Statutes, and is licensed in {site.licensedStates}.
          </p>
          <p>
            This is not a commitment to lend or an offer to extend credit.
            All loans are subject to credit, income, asset and property
            approval. Programs, rates, terms and conditions can change
            without notice and are not available in every state or for every
            loan amount. Other restrictions may apply.
          </p>
          <p>
            Payment figures on this site are estimates for illustration only
            and are not a Loan Estimate. {site.lender} is not acting on
            behalf of, or at the direction of, HUD, the FHA, the VA, the
            USDA or the federal government.
          </p>
        </div>
      </div>
    </footer>
  );
}
