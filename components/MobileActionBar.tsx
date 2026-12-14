"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/lib/site";

/**
 * Phones only: call/text and pre-approval within thumb reach on every page
 * except the pre-approval form itself, where it would sit on the form's own
 * Back and Next buttons. `SiteFooter` carries the bottom padding that keeps
 * the licensing text clear of the bar.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/pre-approve")) return null;

  return (
      <nav
        aria-label="Quick actions"
        className="quick-actions fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-[18px] border border-line bg-white p-2 shadow-[0_10px_30px_-10px_rgba(16,42,67,0.45)] md:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href={site.phoneHref}
          aria-label={`Call or text ${site.name}`}
          className="btn btn-secondary min-w-0 px-3 text-[0.9375rem]"
        >
          <MessageCircle aria-hidden="true" className="size-[1.125rem] flex-none" />
          <span className="truncate">Call/Text {site.firstName}</span>
        </a>
        <Link href="/pre-approve" className="btn btn-primary min-w-0 px-3 text-[0.9375rem]">
          Get Pre-Approved
        </Link>
      </nav>
  );
}
