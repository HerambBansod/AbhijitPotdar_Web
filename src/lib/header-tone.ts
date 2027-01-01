import { useSyncExternalStore } from "react";

/**
 * "over" = light text on a picture, "clear" = dark text on paper, "solid" = dark text on a paper bar.
 * Only the home hero changes it. Every other page uses "solid".
 */
export type Tone = "over" | "clear" | "solid";

let tone: Tone = "over";
const listeners = new Set<() => void>();

export function setHomeTone(next: Tone) {
  if (next === tone) return;
  tone = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const useHomeTone = () => useSyncExternalStore(subscribe, () => tone, () => "over" as Tone);
