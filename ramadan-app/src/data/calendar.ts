// Misri (Fatimid tabular) calendar — used by Alavi Bohras
// 30-year cycle, leap years: 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29

export const MISRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabi ul Awwal",
  "Rabi ul Aakhar",
  "Jumadal Ula",
  "Jumadal Ukhra",
  "Rajab",
  "Shabaan",
  "Ramzan",
  "Shawwal",
  "Zilqad",
  "Zilhaj",
] as const;

const LEAP_YEARS_IN_CYCLE = new Set([2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29]);

export function isLeapYear(hijriYear: number): boolean {
  const pos = ((hijriYear - 1) % 30) + 1;
  return LEAP_YEARS_IN_CYCLE.has(pos);
}

export function monthLength(month: number, hijriYear: number): number {
  // month is 1-indexed (1=Muharram ... 12=Zilhaj)
  if (month === 12) return isLeapYear(hijriYear) ? 30 : 29;
  return month % 2 === 1 ? 30 : 29; // odd months = 30, even = 29
}

export function daysInYear(hijriYear: number): number {
  return isLeapYear(hijriYear) ? 355 : 354;
}

// --- Conversion anchors ---
// Known: 1 Ramzan 1447H = Feb 17, 2026 (Gregorian)
// 1 Muharram 1447H = Feb 17, 2026 - 236 days = June 26, 2025
// (months 1-8 = 30+29+30+29+30+29+30+29 = 236 days)
const ANCHOR_HIJRI = { year: 1447, month: 1, day: 1 }; // 1 Muharram 1447H
const ANCHOR_GREG = new Date(2025, 5, 26); // June 26, 2025

function daysSinceAnchor(year: number, month: number, day: number): number {
  let days = 0;

  if (year > ANCHOR_HIJRI.year) {
    for (let y = ANCHOR_HIJRI.year; y < year; y++) days += daysInYear(y);
  } else if (year < ANCHOR_HIJRI.year) {
    for (let y = year; y < ANCHOR_HIJRI.year; y++) days -= daysInYear(y);
  }

  // Add months in target year
  for (let m = 1; m < month; m++) days += monthLength(m, year);
  days += day - 1;

  return days;
}

export function hijriToGregorian(
  year: number,
  month: number,
  day: number
): Date {
  const days = daysSinceAnchor(year, month, day);
  const result = new Date(ANCHOR_GREG);
  result.setDate(result.getDate() + days);
  return result;
}

export function gregorianToHijri(date: Date): {
  year: number;
  month: number;
  day: number;
} {
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const anchorMs = new Date(
    ANCHOR_GREG.getFullYear(),
    ANCHOR_GREG.getMonth(),
    ANCHOR_GREG.getDate()
  ).getTime();
  let totalDays = Math.round(
    (target.getTime() - anchorMs) / (24 * 60 * 60 * 1000)
  );

  let year = ANCHOR_HIJRI.year;

  if (totalDays >= 0) {
    while (totalDays >= daysInYear(year)) {
      totalDays -= daysInYear(year);
      year++;
    }
  } else {
    while (totalDays < 0) {
      year--;
      totalDays += daysInYear(year);
    }
  }

  let month = 1;
  while (month <= 12 && totalDays >= monthLength(month, year)) {
    totalDays -= monthLength(month, year);
    month++;
  }

  return { year, month, day: totalDays + 1 };
}

// --- Calendar grid builder ---

export interface CalendarDay {
  misriDate: number;
  gregorianDate: string; // "Feb 17"
  gregorianFull: string; // "2026-02-17"
  dayName: string;
  nightSlug?: string;
  label?: string;
  highlight?: "vassek" | "qadr" | "wada" | "eid" | "muharram" | "milad";
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

type SpecialInfo = { label: string; highlight: CalendarDay["highlight"]; nightSlug?: string };

// Fixed-date special days (month, day) → info
function getFixedSpecialDay(month: number, day: number): SpecialInfo | null {
  // Ramzan fixed-date specials
  if (month === 9) {
    switch (day) {
      case 16: return { label: "1st Vassek", highlight: "vassek", nightSlug: "16th-ramzan" };
      case 18: return { label: "2nd Vassek", highlight: "vassek", nightSlug: "18th-ramzan" };
      case 20: return { label: "3rd Vassek", highlight: "vassek", nightSlug: "20th-ramzan" };
      case 22: return { label: "Laylatul Qadr", highlight: "qadr", nightSlug: "laylatul-qadr" };
      // Akhri Jumeraat & Jumma are NOT fixed — computed dynamically below
      case 30: return { label: "Eid Raat", highlight: "eid", nightSlug: "eid-ul-fitr-raat" };
    }
  }
  // Shawwal
  if (month === 10 && day === 1) return { label: "Eid ul Fitr", highlight: "eid", nightSlug: "eid-ul-fitr-din" };
  // Muharram (calendar markers only — no prayer pages)
  if (month === 1 && day === 1) return { label: "Naya Saal", highlight: "muharram" };
  if (month === 1 && day === 10) return { label: "Ashura", highlight: "muharram" };
  // Zilhaj
  if (month === 12 && day === 9) return { label: "Yaum e Arafa", highlight: "eid", nightSlug: "arafa-din" };
  if (month === 12 && day === 10) return { label: "Eid ul Adha", highlight: "eid", nightSlug: "eid-ul-adha-din" };
  if (month === 12 && day === 18) return { label: "Eid e Ghadir", highlight: "eid" };
  // Rajab
  if (month === 7 && day === 13) return { label: "Milad Maula Ali", highlight: "milad", nightSlug: "milad-maula-ali" };
  // Shabaan
  if (month === 8 && day === 15) return { label: "Shabe Baaraat", highlight: "milad", nightSlug: "shabe-baaraat" };
  // Rabi ul Awwal
  if (month === 3 && day === 12) return { label: "Milad un Nabi", highlight: "milad" };

  return null;
}

// Find last Thursday and last Friday of Ramzan for a given Hijri year
function findAkhriJumeeratAndJumma(hijriYear: number): {
  lastThursday: number; // Misri day of month
  lastFriday: number;
} {
  const len = monthLength(9, hijriYear); // Ramzan is always 30 but be safe
  let lastThursday = 0;
  let lastFriday = 0;

  for (let d = 1; d <= len; d++) {
    const greg = hijriToGregorian(hijriYear, 9, d);
    const dow = greg.getDay(); // 0=Sun ... 4=Thu, 5=Fri
    if (dow === 4) lastThursday = d;
    if (dow === 5) lastFriday = d;
  }

  return { lastThursday, lastFriday };
}

export function buildMonthCalendar(
  hijriYear: number,
  hijriMonth: number
): CalendarDay[] {
  const days: CalendarDay[] = [];
  const len = monthLength(hijriMonth, hijriYear);

  // Pre-compute Akhri Jumeraat/Jumma for Ramzan months
  let akhriDays: { lastThursday: number; lastFriday: number } | null = null;
  if (hijriMonth === 9) {
    akhriDays = findAkhriJumeeratAndJumma(hijriYear);
  }

  for (let d = 1; d <= len; d++) {
    const greg = hijriToGregorian(hijriYear, hijriMonth, d);
    const entry: CalendarDay = {
      misriDate: d,
      gregorianDate: `${MONTH_SHORT[greg.getMonth()]} ${greg.getDate()}`,
      gregorianFull: greg.toISOString().slice(0, 10),
      dayName: DAY_NAMES[greg.getDay()],
    };

    // Check fixed-date specials
    const special = getFixedSpecialDay(hijriMonth, d);
    if (special) {
      entry.label = special.label;
      entry.highlight = special.highlight;
      entry.nightSlug = special.nightSlug;
    }

    // Check dynamic Akhri Jumeraat/Jumma (Ramzan only)
    if (akhriDays && hijriMonth === 9) {
      if (d === akhriDays.lastThursday) {
        entry.label = "Akhri Jumeraat";
        entry.highlight = "wada";
        entry.nightSlug = "akhri-jumeraat";
      }
      if (d === akhriDays.lastFriday) {
        entry.label = "Akhri Jumma";
        entry.highlight = "wada";
        entry.nightSlug = "akhri-jumma";
      }
    }

    days.push(entry);
  }

  return days;
}

// Get the first day of week offset (0=Sun) for a given month
export function firstDayOfWeek(
  hijriYear: number,
  hijriMonth: number
): number {
  const greg = hijriToGregorian(hijriYear, hijriMonth, 1);
  return greg.getDay();
}

// Range of years to show
export const YEAR_START = 1447;
export const YEAR_END = 1457; // 10 years
