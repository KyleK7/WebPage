"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { navLinks, site } from "@/lib/site";

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // The menu closes by itself whenever the route changes.
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const onForm = pathname.startsWith("/pre-approve");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        toggleRef.current?.focus();
      }
    };
    // A tap anywhere outside the header closes the menu too.
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-sand">
      <div className="container-page flex min-h-[68px] items-center justify-between gap-2 min-[360px]:gap-4">
        <Link href="/" className="flex min-h-11 min-w-0 flex-col justify-center py-2 leading-tight">
          <span className="display line-clamp-2 text-sm leading-tight text-navy [overflow-wrap:anywhere] min-[360px]:text-base sm:text-xl">
            {site.name}
          </span>
          <span className="hidden truncate text-[0.8125rem] text-muted sm:block">
            {site.title}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.9375rem] font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="inline-flex min-h-11 items-center px-1 text-navy transition-colors hover:text-terracotta-700 aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-2 sm:gap-4">
          <a
            href={site.phoneHref}
            className="nums hidden min-h-11 min-w-11 items-center justify-center gap-2 text-[0.9375rem] font-semibold text-navy transition-colors hover:text-terracotta-700 lg:inline-flex"
          >
            <PhoneIcon />
            <span className="sr-only xl:not-sr-only">
              <span className="sr-only">Call </span>
              {site.phone}
            </span>
          </a>
          {onForm ? (
            // On the form itself the button would only link to this page.
            <a
              href={site.phoneHref}
              className="btn btn-secondary min-h-11 shrink-0 px-3 text-[0.8125rem] min-[360px]:px-4 min-[360px]:text-[0.9375rem] lg:hidden"
            >
              Call or text
            </a>
          ) : (
            <Link
              href="/pre-approve"
              className="btn btn-primary min-h-11 shrink-0 px-3 text-[0.8125rem] min-[360px]:px-4 min-[360px]:text-[0.9375rem]"
            >
              Get pre-approved
            </Link>
          )}
          <button
            type="button"
            ref={toggleRef}
            className="inline-flex size-11 items-center justify-center rounded-control text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line lg:hidden"
      >
        <ul className="container-page py-2 font-medium">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                onClick={() => setOpenOn(null)}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex min-h-12 items-center text-navy aria-[current=page]:font-semibold"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.phoneHref}
              className="nums flex min-h-12 items-center gap-2 font-semibold text-navy"
            >
              <PhoneIcon />
              Call or text {site.phone}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
