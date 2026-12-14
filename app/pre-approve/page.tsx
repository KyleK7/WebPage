import type { Metadata } from "next";

import PreApproveForm from "@/components/PreApproveForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get pre-approved",
  description:
    "Four short steps to start a local pre-approval in Port Orange and Volusia County. No hard credit pull required to start.",
};

export default function PreApprovePage() {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h1 className="display text-h1">Start your pre-approval.</h1>
          <p className="mt-6 max-w-[44ch] text-lead">
            Four short steps, about three minutes. There&rsquo;s no hard
            credit pull to get started, and {site.name} follows up with you
            directly.
          </p>
          <dl className="mt-8 grid gap-5 border-t border-line pt-6">
            <div>
              <dt className="font-semibold text-navy">Making an offer this week?</dt>
              <dd className="mt-1">
                Skip the form.{" "}
                <a href={site.phoneHref} className="link nums inline-flex min-h-11 items-center text-navy">
                  Call or text {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Who sees my answers?</dt>
              <dd className="mt-1">
                {site.name} at {site.lender}. {site.nmls}.
              </dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <PreApproveForm />
        </div>
      </div>
    </section>
  );
}
