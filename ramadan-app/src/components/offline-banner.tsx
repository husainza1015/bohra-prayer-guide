"use client";

import { useState, useEffect } from "react";

export function OfflineBanner() {
  const [offline, setOffline] = useState(false);
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const goOffline = () => {
      setOffline(true);
      setShowBack(false);
    };
    const goOnline = () => {
      setOffline(false);
      setShowBack(true);
      setTimeout(() => setShowBack(false), 3000);
    };

    if (!navigator.onLine) setOffline(true);

    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (showBack) {
    return (
      <div className="fixed inset-x-0 top-0 z-50 bg-[#1a8a3f] px-4 py-2 text-center text-xs font-medium text-white animate-in fade-in duration-300">
        Back online
      </div>
    );
  }

  if (!offline) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-[#00254b] px-4 py-2 text-center text-xs font-medium text-white">
      You&apos;re offline — cached audio will still play
    </div>
  );
}
