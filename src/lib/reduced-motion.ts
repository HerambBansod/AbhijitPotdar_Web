import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (l: () => void) => { const m = matchMedia(query); m.addEventListener("change", l); return () => m.removeEventListener("change", l); };

/** Starts as false on the server so that the first render matches, then follows the visitor's setting. */
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
