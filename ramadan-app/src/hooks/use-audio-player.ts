"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { savePlayback } from "@/lib/playback-store";
import { SAVE_INTERVAL_MS } from "@/lib/constants";

interface UseAudioPlayerOptions {
  nightSlug?: string;
  stepIndex?: number;
  initialTime?: number;
}

export function useAudioPlayer(options?: UseAudioPlayerOptions) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const saveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  // Wake Lock: keep screen on during playback
  const requestWakeLock = useCallback(async () => {
    try {
      if ("wakeLock" in navigator && !wakeLockRef.current) {
        wakeLockRef.current = await navigator.wakeLock.request("screen");
        wakeLockRef.current.addEventListener("release", () => {
          wakeLockRef.current = null;
        });
      }
    } catch {
      // Wake Lock not supported or denied — no-op
    }
  }, []);

  const releaseWakeLock = useCallback(() => {
    wakeLockRef.current?.release();
    wakeLockRef.current = null;
  }, []);

  // Persist position every SAVE_INTERVAL_MS while playing
  const persistPosition = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !options?.nightSlug || !audio.src) return;
    savePlayback({
      nightSlug: options.nightSlug,
      stepIndex: options.stepIndex ?? 0,
      audioSrc: audio.currentSrc,
      currentTime: audio.currentTime,
      savedAt: Date.now(),
    });
  }, [options?.nightSlug, options?.stepIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      if (options?.initialTime && options.initialTime > 0 && options.initialTime < audio.duration) {
        audio.currentTime = options.initialTime;
        setCurrentTime(options.initialTime);
      }
    };
    const onDurationChange = () => {
      if (audio.duration && isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      setIsPlaying(false);
      persistPosition();
      releaseWakeLock();
    };
    const onPlay = () => {
      setIsPlaying(true);
      requestWakeLock();
    };
    const onPause = () => {
      setIsPlaying(false);
      persistPosition();
      releaseWakeLock();
    };
    const onError = () => {
      setError("Audio could not be loaded. Format may not be supported on this device.");
      setIsPlaying(false);
      releaseWakeLock();
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      releaseWakeLock();
    };
  }, [options?.initialTime, persistPosition, requestWakeLock, releaseWakeLock]);

  // Save position periodically while playing
  useEffect(() => {
    if (isPlaying) {
      saveIntervalRef.current = setInterval(persistPosition, SAVE_INTERVAL_MS);
    } else if (saveIntervalRef.current) {
      clearInterval(saveIntervalRef.current);
      saveIntervalRef.current = null;
    }
    return () => {
      if (saveIntervalRef.current) clearInterval(saveIntervalRef.current);
    };
  }, [isPlaying, persistPosition]);

  // Save on page visibility change (phone lock, tab switch)
  // Re-acquire wake lock when page becomes visible again
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        persistPosition();
      } else if (isPlaying) {
        requestWakeLock();
      }
    };
    const onBeforeUnload = () => persistPosition();

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [persistPosition, isPlaying, requestWakeLock]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      setError(null);
      audio.play().catch((err) => {
        console.warn("Audio play failed:", err);
        setError("Could not play audio. Try tapping play again.");
        setIsPlaying(false);
      });
    }
  }, [isPlaying]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const changeRate = useCallback((rate: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = rate;
    setPlaybackRate(rate);
  }, []);

  const reset = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  const remaining = duration > 0 ? duration - currentTime : 0;

  return {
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
    reset,
  };
}
