"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { loadPlayback, clearPlayback } from "@/lib/playback-store";
import { nights } from "@/data/nights";
import { RESUME_THRESHOLD_SECONDS } from "@/lib/constants";

export function ResumeBar() {
  const [saved, setSaved] = useState<{
    slug: string;
    title: string;
    stepIndex: number;
    currentTime: number;
  } | null>(null);

  useEffect(() => {
    const pb = loadPlayback();
    if (!pb || pb.currentTime < RESUME_THRESHOLD_SECONDS) return;
    const night = nights.find((n) => n.slug === pb.nightSlug);
    if (!night) return;
    setSaved({
      slug: pb.nightSlug,
      title: night.title,
      stepIndex: pb.stepIndex,
      currentTime: pb.currentTime,
    });
  }, []);

  if (!saved) return null;

  const mins = Math.floor(saved.currentTime / 60);
  const secs = String(Math.floor(saved.currentTime % 60)).padStart(2, "0");

  return (
    <div className="mb-5 rounded-lg border border-[#e07800]/30 bg-[#e07800]/10 p-4">
      <p className="text-sm text-[#00254b]">
        Continue <span className="font-semibold">{saved.title}</span> — Step{" "}
        {saved.stepIndex + 1} at {mins}:{secs}
      </p>
      <div className="mt-2 flex gap-2">
        <Link
          href={`/${saved.slug}`}
          className="rounded-md bg-[#e07800] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#ff9900]"
        >
          Resume
        </Link>
        <button
          onClick={() => {
            clearPlayback();
            setSaved(null);
          }}
          className="rounded-md border border-[#b9d9eb] px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
