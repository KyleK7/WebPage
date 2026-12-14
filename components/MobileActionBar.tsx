"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/lib/site";

/**
 * Phones only: call/text and pre-approval within thumb reach on every page
 * except the pre-approval form itself, where it would sit on the form's own
 * Back and Next buttons.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/pre-approve")) return null;

  return (
    <>
      {/* Keeps the end of the footer clear of the bar. */}
      <div aria-hidden="true" className="h-[5.5rem] bg-navy md:hidden" />
      <nav
        aria-label="Quick actions"
        className="quick-actions fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-[18px] border border-line bg-white/95 p-2 shadow-[0_10px_30px_-10px_rgba(16,42,67,0.45)] backdrop-blur md:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href={site.phoneHref}
          aria-label={`Call or text ${site.name}`}
          className="btn btn-secondary min-w-0 px-3 text-[0.9375rem]"
        >
          <MessageCircle aria-hidden="true" className="size-[1.125rem] flex-none" />
          <span className="truncate">Call/Text {site.name}</span>
        </a>
        <Link href="/pre-approve" className="btn btn-primary min-w-0 px-3 text-[0.9375rem]">
          Get Pre-Approved
        </Link>
      </nav>
    </>
  );
}
