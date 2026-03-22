"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  MISRI_MONTHS,
  YEAR_START,
  YEAR_END,
  gregorianToHijri,
  hijriToGregorian,
  monthLength,
} from "@/data/calendar";

const GREG_MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

export function MisriCalendar() {
  const todayHijri = useMemo(() => gregorianToHijri(new Date()), []);
  const inRange =
    todayHijri.year >= YEAR_START && todayHijri.year <= YEAR_END;
  const year = inRange ? todayHijri.year : YEAR_START;
  const month = inRange ? todayHijri.month : 9;

  const gregStart = hijriToGregorian(year, month, 1);
  const gregEnd = hijriToGregorian(year, month, monthLength(month, year));
  const gregLabel = `${GREG_MONTHS[gregStart.getMonth()]} ${gregStart.getDate()} – ${GREG_MONTHS[gregEnd.getMonth()]} ${gregEnd.getDate()}, ${gregEnd.getFullYear()}`;

  return (
    <Link href="/calendar" className="block">
      <div className="rounded-xl border border-[#b9d9eb] bg-white p-4 transition-all hover:border-[#e07800]/40 hover:shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Misri Calendar
            </h2>
            <p className="text-xs text-muted-foreground">
              {MISRI_MONTHS[month - 1]} {year}H — {gregLabel}
            </p>
            {inRange && (
              <p className="mt-1 text-xs font-medium text-[#e07800]">
                Today: {todayHijri.day} {MISRI_MONTHS[todayHijri.month - 1]} {todayHijri.year}H
              </p>
            )}
          </div>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-muted-foreground"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
