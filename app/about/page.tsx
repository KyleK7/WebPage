import type { Metadata } from "next";
import Link from "next/link";

import Headshot from "@/components/Headshot";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A local Port Orange mortgage loan officer you can call or text directly. Why a Volusia County lender beats an out-of-state call center.",
};

const advantages = [
  {
    title: "Listing agents recognize the letter",
    body: "In a multiple-offer situation the seller's agent calls the lender. A pre-approval from someone they've closed with in Volusia County is easier to say yes to than one from a 1-800 number.",
  },
  {
    title: "Available on weekends for urgent offers",
    body: "Most offers get written on Saturday and Sunday. If you find the house on a weekend, you can get an updated letter for that exact price the same day.",
  },
  {
    title: "Local closing coordinators on speed dial",
    body: "Working relationships with local title companies, insurance agents and appraisers mean problems get solved with a phone call instead of a ticket queue.",
  },
];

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

      <section className="section">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="display text-h2">
              Why local beats an out-of-state call center
            </h2>
            <p className="mt-4 text-muted">
              An out-of-state lender can quote a rate. Getting an offer
              accepted and closed on time in Volusia County takes someone who
              works here.
            </p>
            <ServiceAreaMap className="mt-8 hidden w-full max-w-[18rem] lg:block" />
          </div>
          <ul className="lg:col-span-8">
            {advantages.map((item) => (
              <li key={item.title} className="border-b border-line py-6 first:border-t">
                <h3 className="display text-h3">{item.title}</h3>
                <p className="mt-2 max-w-[62ch]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="book" className="section border-t border-line bg-sand-200">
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
