import type { Metadata } from "next";
import Link from "next/link";

import Headshot from "@/components/Headshot";
import LocalEdgeBento from "@/components/LocalEdgeBento";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A local Port Orange mortgage loan officer you can call or text directly. Why a Volusia County lender beats an out-of-state call center.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page hero grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Headshot className="mx-auto max-w-[20rem] lg:max-w-none" />
          </div>
          <div className="lg:col-span-8">
            <h1 className="display text-h1 break-words">
              Hi, I&rsquo;m {site.name}.
            </h1>
            <p className="nums mt-4 font-semibold text-navy">
              {site.title} at {site.lender} &middot; {site.nmls}
            </p>
            <div className="mt-6 grid max-w-[62ch] gap-4 text-lead">
              <p>
                I help people in Port Orange, Daytona Beach and across
                Volusia County finance their homes. You work with me from the
                first phone call to closing day, and you have my cell number
                the whole way.
              </p>
              <p>
                A mortgage is the biggest loan most people ever take, and
                it&rsquo;s usually explained badly. My job is to lay out your
                options in plain English, show you the real monthly cost
                including Florida taxes and insurance, and keep your closing
                on schedule.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={site.phoneHref} className="btn btn-navy nums">
                Call {site.phone}
              </a>
              <a href={site.smsHref} className="btn btn-secondary nums">
                Text {site.phone}
              </a>
              <a href={site.emailHref} className="btn btn-secondary break-all">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <LocalEdgeBento />

      <section id="book" className="section bg-sand-200">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-h2">Book a 15-minute strategy call</h2>
            <p className="mt-4 max-w-[46ch] text-lead">
              Pick a time and we&rsquo;ll talk through your budget, your
              timeline and which loan fits. No paperwork needed for the first
              call.
            </p>
            <p className="mt-6">
              Rather skip the call?{" "}
              <Link href="/pre-approve" className="link inline-flex min-h-11 items-center text-navy">
                Start your pre-approval online
              </Link>
            </p>
          </div>

          {/* Replace this block with the Calendly inline embed for [CALENDLY_URL]. */}
          <div className="lg:col-span-7">
            <div className="flex min-h-[26rem] flex-col items-center justify-center gap-4 rounded-panel border-2 border-dashed border-muted/60 bg-white p-8 text-center">
              <svg aria-hidden="true" className="text-teal" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6" />
              </svg>
              <p className="display text-h3 text-navy">Booking calendar goes here</p>
              <p className="max-w-[40ch] break-all text-muted">
                Calendly embed for {site.calendlyUrl}
              </p>
              <a href={site.calendlyUrl} className="btn btn-secondary">
                Open the booking page
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
