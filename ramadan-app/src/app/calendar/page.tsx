import type { Metadata } from "next";
import { MisriCalendarFull } from "@/components/misri-calendar-full";

export const metadata: Metadata = {
  title: "Misri Calendar",
  description:
    "Misri (Fatimid) calendar for Bohras — 1447H to 1457H with all special dates marked.",
};

export default function CalendarPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Misri Calendar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          1447H – 1457H &middot; Tap any highlighted date for its aamal
        </p>
      </div>
      <MisriCalendarFull />
    </div>
  );
}
