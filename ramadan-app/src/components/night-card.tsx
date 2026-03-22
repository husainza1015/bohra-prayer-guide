import Link from "next/link";
import type { Night } from "@/data/nights";

const iconMap: Record<string, React.ReactNode> = {
  // Crescent moon — Vassek nights
  "🌙": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e07800" opacity="0.15" />
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke="#e07800"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Star — Laylatul Qadr
  "✨": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e07800" opacity="0.15" />
      <polygon
        points="12,2 15,9 22,9.5 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.5 9,9"
        stroke="#e07800"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Hands (dua) — Akhri Jumeraat
  "🤲": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e07800" opacity="0.15" />
      <path
        d="M7 13c0-3 1.5-7 2.5-7s1.5 4 1.5 4h2s0-4 1.5-4 2.5 4 2.5 7c0 2-1 4-5 4s-5-2-5-4z"
        stroke="#e07800"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Mosque — Akhri Jumma
  "🕌": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e07800" opacity="0.15" />
      <path
        d="M4 18h16M6 18v-5a6 6 0 0 1 12 0v5M12 6V4M12 6a3 3 0 0 0-3 3h6a3 3 0 0 0-3-3z"
        stroke="#e07800"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Celebration — Eid
  "🎉": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e07800" opacity="0.15" />
      <path
        d="M12 3v2M5.6 5.6l1.4 1.4M3 12h2M5.6 18.4l1.4-1.4M12 19v2M18.4 18.4l-1.4-1.4M21 12h-2M18.4 5.6l-1.4 1.4"
        stroke="#e07800"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3" stroke="#e07800" strokeWidth="1.5" />
    </svg>
  ),
};

interface NightCardProps {
  night: Night;
}

export function NightCard({ night }: NightCardProps) {
  return (
    <Link href={`/${night.slug}`} className="group block">
      <div className="rounded-xl border border-[#b9d9eb] bg-white/80 p-6 transition-all duration-200 group-hover:border-[#e07800]/40 group-hover:bg-white">
        <div className="mb-3">
          {iconMap[night.icon] ?? (
            <span className="text-3xl">{night.icon}</span>
          )}
        </div>
        <h2 className="text-lg font-semibold text-foreground">
          {night.title}
        </h2>
        <p className="mt-1 text-sm text-[#e07800]">{night.subtitle}</p>
        <p className="mt-2 text-xs text-muted-foreground">{night.date}</p>
        <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
          <span>{night.steps.length} steps</span>
          <span className="text-[#b9d9eb]">·</span>
          <span>
            {night.steps.filter((s) => s.audioSrc).length} audio
          </span>
        </div>
      </div>
    </Link>
  );
}
