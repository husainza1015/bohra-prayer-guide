"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Step } from "@/data/nights";
import { StepCard } from "./step-card";
import { ProgressBar } from "./progress-bar";
import Link from "next/link";
import { loadPlayback, clearPlayback } from "@/lib/playback-store";
import {
  RESUME_THRESHOLD_SECONDS,
  SWIPE_MIN_DX,
  SWIPE_MIN_TIME_MS,
  SWIPE_MAX_TIME_MS,
  SWIPE_DIRECTION_RATIO,
} from "@/lib/constants";

interface StepNavigatorProps {
  steps: Step[];
  nightSlug: string;
}

export function StepNavigator({ steps, nightSlug }: StepNavigatorProps) {
  const [current, setCurrent] = useState(0);
  const [initialAudioTime, setInitialAudioTime] = useState(0);
  const [showResume, setShowResume] = useState(false);
  const [resumeData, setResumeData] = useState<{
    stepIndex: number;
    currentTime: number;
  } | null>(null);
  const [done, setDone] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const stepContentRef = useRef<HTMLDivElement>(null);

  // Check for saved playback on mount
  useEffect(() => {
    const saved = loadPlayback();
    if (
      saved &&
      saved.nightSlug === nightSlug &&
      saved.currentTime > RESUME_THRESHOLD_SECONDS
    ) {
      setResumeData({
        stepIndex: saved.stepIndex,
        currentTime: saved.currentTime,
      });
      setShowResume(true);
    }
  }, [nightSlug]);

  // Auto-scroll to audio player when step has audio
  useEffect(() => {
    if (!stepContentRef.current) return;
    const hasAudio = steps[current]?.audioSrc;
    if (hasAudio) {
      // Small delay to let the DOM render the audio player
      const timer = setTimeout(() => {
        const audioEl = stepContentRef.current?.querySelector(
          "[aria-label='Audio progress']"
        );
        audioEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [current, steps]);

  const handleResume = useCallback(() => {
    if (resumeData) {
      setCurrent(resumeData.stepIndex);
      setInitialAudioTime(resumeData.currentTime);
    }
    setShowResume(false);
  }, [resumeData]);

  const handleDismissResume = useCallback(() => {
    clearPlayback();
    setShowResume(false);
  }, []);

  const goNext = useCallback(() => {
    if (current < steps.length - 1) {
      setCurrent(current + 1);
      setInitialAudioTime(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      clearPlayback();
      setDone(true);
    }
  }, [current, steps.length]);

  const goPrev = useCallback(() => {
    if (current > 0) {
      setCurrent(current - 1);
      setInitialAudioTime(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [current]);

  const handleRestart = useCallback(() => {
    setCurrent(0);
    setInitialAudioTime(0);
    setDone(false);
    clearPlayback();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest("[role=slider]") ||
      target.closest("button") ||
      target.closest("a") ||
      target.closest("audio")
    )
      return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      const dy = e.changedTouches[0].clientY - touchStartY.current;
      const elapsed = Date.now() - touchStartTime.current;

      if (
        Math.abs(dx) > SWIPE_MIN_DX &&
        Math.abs(dx) > Math.abs(dy) * SWIPE_DIRECTION_RATIO &&
        elapsed > SWIPE_MIN_TIME_MS &&
        elapsed < SWIPE_MAX_TIME_MS
      ) {
        if (dx < 0 && current < steps.length - 1) {
          goNext();
        } else if (dx > 0) {
          goPrev();
        }
      }
    },
    [goNext, goPrev, current, steps.length]
  );

  // Done state
  if (done) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <div className="text-4xl">✅</div>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Aamal Complete
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          May your prayers be accepted. Dua ma yaad karjo.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={handleRestart}
            className="rounded-lg border border-[#b9d9eb] px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-[#e8f1f8]"
          >
            Restart
          </button>
          <Link
            href="/"
            className="rounded-lg bg-[#e07800] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#ff9900]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      {/* Resume banner */}
      {showResume && resumeData && (
        <div className="mb-4 rounded-lg border border-[#e07800]/30 bg-[#e07800]/10 p-3">
          <p className="text-sm text-[#00254b]">
            Resume from Step {resumeData.stepIndex + 1} at{" "}
            {Math.floor(resumeData.currentTime / 60)}:
            {String(Math.floor(resumeData.currentTime % 60)).padStart(2, "0")}?
          </p>
          <div className="mt-2 flex gap-2">
            <button
              onClick={handleResume}
              className="rounded-md bg-[#e07800] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#ff9900]"
            >
              Resume
            </button>
            <button
              onClick={handleDismissResume}
              className="rounded-md border border-[#b9d9eb] px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Start Fresh
            </button>
          </div>
        </div>
      )}

      <ProgressBar currentStep={current} totalSteps={steps.length} />

      <div ref={stepContentRef} className="mt-6 min-h-[300px]">
        <StepCard
          key={`${nightSlug}-${current}`}
          step={steps[current]}
          stepNumber={current + 1}
          totalSteps={steps.length}
          nightSlug={nightSlug}
          initialAudioTime={initialAudioTime}
        />
      </div>

      {/* Navigation — 48px+ touch targets */}
      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="rounded-lg border border-[#b9d9eb] px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-[#e8f1f8] disabled:pointer-events-none disabled:opacity-30"
        >
          Back
        </button>

        <span className="text-xs text-muted-foreground">
          {current + 1} / {steps.length}
        </span>

        <button
          onClick={goNext}
          className="rounded-lg bg-[#e07800] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#ff9900]"
        >
          {current === steps.length - 1 ? "Done" : "Next"}
        </button>
      </div>
    </div>
  );
}
