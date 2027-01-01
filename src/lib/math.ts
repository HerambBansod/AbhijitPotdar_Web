export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** How far t is between a and b, from 0 to 1. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
