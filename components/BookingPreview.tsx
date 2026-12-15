"use client";

import { CalendarClock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { bookingIsLive, site } from "@/lib/site";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = ["9:00 AM", "10:30 AM", "12:00 PM", "2:30 PM", "4:00 PM", "6:30 PM"];

const option =
  "nums min-h-11 rounded-control border px-3 font-semibold transition-colors duration-150";
const optionOn = "border-plat bg-plat text-film";
const optionOff = "border-control bg-white text-plat hover:border-plat";

/**
 * Scheduling card for the 15-minute strategy call. The visitor picks a
 * preferred day and time; the button opens the live booking page once
 * `site.calendlyUrl` is set, and until then carries the choice into the
 * pre-approval form as a call request.
 */
export default function BookingPreview() {
  const [day, setDay] = useState("Tue");
  const [time, setTime] = useState("10:30 AM");
  const choice = `${day} ${time}`;
  const label = `Request ${day} at ${time}`;

  return (
    <div className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <CalendarClock aria-hidden="true" className="mt-1 size-7 flex-none text-field" strokeWidth={1.5} />
        <div>
          <h3 className="display text-h3 text-plat">15-minute strategy call</h3>
          <p className="mt-1 text-muted">
            By phone with {site.name}. No paperwork and no credit pull.
          </p>
        </div>
      </div>

      <fieldset className="mt-6 border-t border-line pt-6">
        <legend className="float-left mb-3 w-full font-semibold text-plat">Preferred day</legend>
        <div className="clear-both grid grid-cols-3 gap-2 sm:grid-cols-6">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={day === d}
              onClick={() => setDay(d)}
              className={`${option} ${day === d ? optionOn : optionOff}`}
            >
              {d}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="float-left mb-3 w-full font-semibold text-plat">Preferred time</legend>
        <div className="clear-both grid grid-cols-2 gap-2 sm:grid-cols-3">
          {times.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={time === t}
              onClick={() => setTime(t)}
              className={`${option} ${time === t ? optionOn : optionOff}`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        {bookingIsLive ? (
          <a href={site.calendlyUrl} className="btn btn-primary nums">
            {label}
          </a>
        ) : (
          <Link
            href={`/pre-approve?call=${encodeURIComponent(choice)}`}
            className="btn btn-primary nums"
          >
            {label}
          </Link>
        )}
        <a href={site.smsHref} className="btn btn-secondary">
          Text {site.firstName} instead
        </a>
      </div>
      <p className="mt-4 text-small text-muted">
{bookingIsLive
          ? `Opens ${site.firstName}\u2019s calendar to confirm the time.`
          : `Next you\u2019ll answer four short questions so the call starts with your numbers. These are preferred times, not confirmed openings; ${site.firstName} confirms your call by text or email.`}
      </p>
    </div>
  );
}
