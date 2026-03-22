"use client";

import { useState, useEffect } from "react";

const DISMISSED_KEY = "ramadan-aamals-install-dismissed";

export function InstallPrompt() {
  const [show, setShow] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    // Don't show if already dismissed or already installed as PWA
    if (localStorage.getItem(DISMISSED_KEY)) return;
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const ua = navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua) && !("MSStream" in window);
    const android = /android/.test(ua);

    setIsIOS(ios);
    setIsAndroid(android);

    // Android/Chrome: listen for the native install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // iOS: show manual instructions after short delay
    if (ios) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("beforeinstallprompt", handler);
      };
    }

    // Fallback: show after delay if no native prompt fires
    const fallback = setTimeout(() => {
      if (!window.matchMedia("(display-mode: standalone)").matches) {
        setShow(true);
      }
    }, 3000);

    return () => {
      clearTimeout(fallback);
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    localStorage.setItem(DISMISSED_KEY, "1");
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === "accepted") {
        dismiss();
      }
      setDeferredPrompt(null);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4">
      <div className="mx-auto max-w-lg rounded-xl border border-[#b9d9eb] bg-white p-4 shadow-lg">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00254b]">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <circle cx="14" cy="14" r="8" fill="#e07800" />
              <circle cx="18" cy="11" r="6.5" fill="#00254b" />
              <polygon
                points="21,10 22,13 25,13 23,15 24,18 21,16 18,18 19,15 17,13 20,13"
                fill="#e07800"
              />
            </svg>
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              Add to Home Screen
            </p>

            {isIOS ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Tap the{" "}
                <svg
                  className="mx-0.5 inline-block"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0066a4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>{" "}
                <strong>Share</strong> button, then scroll down and tap{" "}
                <strong>&quot;Add to Home Screen&quot;</strong> for offline access.
              </p>
            ) : deferredPrompt ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Install this app for quick access and offline audio playback.
              </p>
            ) : isAndroid ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Tap the <strong>⋮ menu</strong> in your browser, then{" "}
                <strong>&quot;Add to Home Screen&quot;</strong> for offline access.
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Add this app to your home screen for quick access and offline
                audio playback.
              </p>
            )}

            <div className="mt-2.5 flex gap-2">
              {deferredPrompt && (
                <button
                  onClick={handleInstall}
                  className="rounded-md bg-[#e07800] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#ff9900]"
                >
                  Install
                </button>
              )}
              <button
                onClick={dismiss}
                className="rounded-md border border-[#b9d9eb] px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {deferredPrompt ? "Not now" : "Got it"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// TypeScript: extend for the beforeinstallprompt event
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
  }
}
