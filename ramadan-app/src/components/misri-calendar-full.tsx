"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  MISRI_MONTHS,
  YEAR_START,
  YEAR_END,
  buildMonthCalendar,
  firstDayOfWeek,
  gregorianToHijri,
  hijriToGregorian,
  monthLength,
} from "@/data/calendar";
import type { CalendarDay } from "@/data/calendar";

const highlightStyles: Record<string, string> = {
  vassek: "bg-[#e07800]/10 border-[#e07800]/30 text-[#e07800]",
  qadr: "bg-[#7b2d8e]/10 border-[#7b2d8e]/30 text-[#7b2d8e]",
  wada: "bg-[#0066a4]/10 border-[#0066a4]/30 text-[#0066a4]",
  eid: "bg-[#1a8a3f]/10 border-[#1a8a3f]/30 text-[#1a8a3f]",
  muharram: "bg-[#8b0000]/10 border-[#8b0000]/30 text-[#8b0000]",
  milad: "bg-[#2e7d32]/10 border-[#2e7d32]/30 text-[#2e7d32]",
};

const highlightDot: Record<string, string> = {
  vassek: "bg-[#e07800]",
  qadr: "bg-[#7b2d8e]",
  wada: "bg-[#0066a4]",
  eid: "bg-[#1a8a3f]",
  muharram: "bg-[#8b0000]",
  milad: "bg-[#2e7d32]",
};

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const GREG_MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

function DayCell({ day, isToday }: { day: CalendarDay; isToday: boolean }) {
  const isSpecial = !!day.highlight;
  const style = day.highlight ? highlightStyles[day.highlight] : "";

  const content = (
    <div
      className={`relative flex flex-col items-center rounded-lg border px-0.5 py-2 transition-all ${
        isToday
          ? "border-[#e07800] bg-[#e07800]/5 ring-1 ring-[#e07800]/30"
          : isSpecial
            ? `${style} hover:shadow-md`
            : "border-transparent hover:border-[#b9d9eb] hover:bg-white"
      }`}
    >
      <span className={`text-lg font-semibold ${isToday ? "text-[#e07800]" : isSpecial ? "" : "text-foreground"}`}>
        {day.misriDate}
      </span>
      <span className="text-[9px] leading-tight text-muted-foreground">
        {day.gregorianDate}
      </span>
      {day.highlight && (
        <div className={`mt-0.5 h-1.5 w-1.5 rounded-full ${highlightDot[day.highlight]}`} />
      )}
      {day.label && (
        <span className="mt-0.5 text-center text-[7px] font-medium leading-tight">
          {day.label}
        </span>
      )}
    </div>
  );

  if (day.nightSlug) {
    return <Link href={`/${day.nightSlug}`} className="block">{content}</Link>;
  }
  return content;
}

export function MisriCalendarFull() {
  const todayHijri = useMemo(() => gregorianToHijri(new Date()), []);
  const initial =
    todayHijri.year >= YEAR_START && todayHijri.year <= YEAR_END
      ? todayHijri
      : { year: YEAR_START, month: 9 };

  const [year, setYear] = useState(initial.year);
  const [month, setMonth] = useState(initial.month);

  const days = useMemo(() => buildMonthCalendar(year, month), [year, month]);
  const startDow = useMemo(() => firstDayOfWeek(year, month), [year, month]);
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const gregStart = hijriToGregorian(year, month, 1);
  const gregEnd = hijriToGregorian(year, month, monthLength(month, year));
  const gregLabel = `${GREG_MONTHS[gregStart.getMonth()]} ${gregStart.getDate()}, ${gregStart.getFullYear()} – ${GREG_MONTHS[gregEnd.getMonth()]} ${gregEnd.getDate()}, ${gregEnd.getFullYear()}`;

  const goPrev = () => {
    if (month === 1) {
      if (year > YEAR_START) { setYear(year - 1); setMonth(12); }
    } else { setMonth(month - 1); }
  };
  const goNext = () => {
    if (month === 12) {
      if (year < YEAR_END) { setYear(year + 1); setMonth(1); }
    } else { setMonth(month + 1); }
  };
  const goToday = () => {
    const h = gregorianToHijri(new Date());
    if (h.year >= YEAR_START && h.year <= YEAR_END) {
      setYear(h.year); setMonth(h.month);
    }
  };

  const canPrev = year > YEAR_START || month > 1;
  const canNext = year < YEAR_END || month < 12;

  return (
    <div>
      {/* Navigation */}
      <div className="flex items-center justify-between rounded-xl border border-[#b9d9eb] bg-white p-3">
        <button onClick={goPrev} disabled={!canPrev} className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-[#e8f1f8] hover:text-foreground disabled:opacity-30" aria-label="Previous month">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>

        <div className="text-center">
          <div className="flex items-center gap-2">
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="rounded-md border border-[#b9d9eb] bg-white px-2 py-1 text-sm font-semibold text-foreground">
              {MISRI_MONTHS.map((name, i) => <option key={i} value={i + 1}>{name}</option>)}
            </select>
            <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="rounded-md border border-[#b9d9eb] bg-white px-2 py-1 text-sm font-semibold text-foreground">
              {Array.from({ length: YEAR_END - YEAR_START + 1 }, (_, i) => YEAR_START + i).map((y) => <option key={y} value={y}>{y}H</option>)}
            </select>
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">{gregLabel}</p>
          <button onClick={goToday} className="mt-0.5 text-[10px] font-medium text-[#e07800] hover:underline">Go to today</button>
        </div>

        <button onClick={goNext} disabled={!canNext} className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-[#e8f1f8] hover:text-foreground disabled:opacity-30" aria-label="Next month">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      {/* Calendar grid */}
      <div className="mt-4 rounded-xl border border-[#b9d9eb] bg-white p-3">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1">
          {WEEKDAYS.map((d, i) => (
            <div key={i} className="text-center text-xs font-medium text-muted-foreground py-1">{d}</div>
          ))}
        </div>

        {/* Days */}
        <div className="mt-1 grid grid-cols-7 gap-1">
          {Array.from({ length: startDow }, (_, i) => <div key={`e-${i}`} />)}
          {days.map((day) => (
            <DayCell key={day.misriDate} day={day} isToday={day.gregorianFull === todayStr} />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-muted-foreground">
        {[
          { color: "bg-[#e07800]", label: "Vassek" },
          { color: "bg-[#7b2d8e]", label: "Laylatul Qadr" },
          { color: "bg-[#0066a4]", label: "Wada" },
          { color: "bg-[#1a8a3f]", label: "Eid" },
          { color: "bg-[#8b0000]", label: "Muharram" },
          { color: "bg-[#2e7d32]", label: "Milad" },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1">
            <span className={`inline-block h-2 w-2 rounded-full ${color}`} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
