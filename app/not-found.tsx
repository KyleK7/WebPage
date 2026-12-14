import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page">
        <h1 className="display max-w-[18ch] text-h1">That page isn&rsquo;t here.</h1>
        <p className="mt-6 max-w-[52ch] text-lead">
          The link may be old or mistyped. These are the pages most people
          are looking for.
        </p>
        <ul className="mt-8 max-w-xl border-t border-line font-semibold">
          {[
            ["Estimate a monthly payment", "/#calculator"],
            ["Compare loan programs", "/loans"],
            ["Start a pre-approval", "/pre-approve"],
            [`About ${site.name}`, "/about"],
          ].map(([label, href]) => (
            <li key={href} className="border-b border-line">
              <Link href={href} className="link flex min-h-12 items-center text-navy">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <a href={site.phoneHref} className="btn btn-secondary nums">
            Call or text {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
