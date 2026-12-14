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
      <div className="container-page grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-5">
          <h1 className="display text-h1">Start your pre-approval.</h1>
          <p className="mt-4 max-w-[44ch] text-lead lg:mt-6">
            Four short steps and no hard credit pull. {site.name} follows up
            with you directly.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <PreApproveForm />
        </div>
        <div className="lg:col-span-5">
          <dl className="grid gap-5 border-t border-line pt-6">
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
                {site.name} at {site.lender}.{" "}
                <span className="whitespace-nowrap">{site.nmls}</span>.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
