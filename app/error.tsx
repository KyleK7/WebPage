"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

import { site } from "@/lib/site";

export default function PageError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <div className="container-page">
        <h1 className="display max-w-[18ch] text-h1">This page didn&rsquo;t load.</h1>
        <p className="mt-6 max-w-[52ch] text-lead">
          Something went wrong on our side. Try again, or call or text and
          we&rsquo;ll help you directly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-primary" onClick={() => retry()}>
            Try again
          </button>
          <a href={site.phoneHref} className="btn btn-secondary nums">
            Call or text {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
