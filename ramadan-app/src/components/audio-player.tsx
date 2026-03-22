"use client";

import { useAudioPlayer } from "@/hooks/use-audio-player";

function formatTime(seconds: number): string {
  if (!seconds || !isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const SPEEDS = [0.75, 1, 1.25, 1.5];

interface AudioPlayerProps {
  src: string;
  type: string;
  nightSlug?: string;
  stepIndex?: number;
  initialTime?: number;
}

export function AudioPlayer({
  src,
  type,
  nightSlug,
  stepIndex,
  initialTime,
}: AudioPlayerProps) {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    remaining,
    playbackRate,
    error,
    toggle,
    seek,
    changeRate,
  } = useAudioPlayer({ nightSlug, stepIndex, initialTime });

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="rounded-lg border border-[#e07800]/25 bg-[#e07800]/8 p-4">
      <audio ref={audioRef} preload="metadata">
        <source src={src} type={type} />
        <source src={src} />
      </audio>

      {error && (
        <p className="mb-2 text-xs text-red-600">{error}</p>
      )}

      <div className="flex items-center justify-center gap-4">
        {/* Rewind 10s — 48px touch target */}
        <button
          onClick={() => seek(Math.max(0, currentTime - 10))}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors active:bg-[#e8f1f8] hover:text-foreground"
          aria-label="Rewind 10 seconds"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
          </svg>
        </button>

        {/* Play/Pause — large 56px touch target */}
        <button
          onClick={toggle}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e07800] text-white shadow-md transition-colors hover:bg-[#ff9900] active:scale-95"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor">
              <rect x="3" y="2" width="4" height="12" rx="1" />
              <rect x="9" y="2" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 2.5v11l9-5.5z" />
            </svg>
          )}
        </button>

        {/* Forward 10s — 48px touch target */}
        <button
          onClick={() => seek(Math.min(duration, currentTime + 10))}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors active:bg-[#e8f1f8] hover:text-foreground"
          aria-label="Forward 10 seconds"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
        </button>
      </div>

      {/* Progress bar — taller touch area */}
      <div className="mt-3">
        <div
          className="relative h-3 cursor-pointer rounded-full bg-[#d4e8f4] active:h-4"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const pct = x / rect.width;
            seek(pct * duration);
          }}
          onTouchMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const pct = Math.max(0, Math.min(1, x / rect.width));
            seek(pct * duration);
          }}
          role="slider"
          aria-label="Audio progress"
          aria-valuenow={Math.round(currentTime)}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          tabIndex={0}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[#e07800] transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
          {duration > 0 && (
            <div
              className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e07800] bg-white shadow-sm"
              style={{ left: `${progress}%` }}
            />
          )}
        </div>

        <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <span className="text-[#e07800]/70">-{formatTime(remaining)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Speed control — larger tap targets */}
      <div className="mt-2 flex items-center justify-center gap-1">
        {SPEEDS.map((speed) => (
          <button
            key={speed}
            onClick={() => changeRate(speed)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              playbackRate === speed
                ? "bg-[#e07800]/15 text-[#e07800]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {speed}x
          </button>
        ))}
      </div>
    </div>
  );
}
