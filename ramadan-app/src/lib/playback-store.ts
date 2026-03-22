const STORAGE_KEY = "ramadan-aamals-playback";

export interface PlaybackState {
  nightSlug: string;
  stepIndex: number;
  audioSrc: string;
  currentTime: number;
  savedAt: number; // Date.now()
}

export function savePlayback(state: PlaybackState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable — silently ignore
  }
}

export function loadPlayback(): PlaybackState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw) as PlaybackState;
    // Expire after 7 days
    if (Date.now() - state.savedAt > 7 * 24 * 60 * 60 * 1000) {
      clearPlayback();
      return null;
    }
    return state;
  } catch {
    return null;
  }
}

export function clearPlayback() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
