"use client";

import Image from "next/image";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { stages } from "@/content/stages";
import { drawPlan } from "@/lib/floor-plan";
import { setHomeTone } from "@/lib/header-tone";
import { lerp, seg, smooth } from "@/lib/math";
import { useReducedMotion } from "@/lib/reduced-motion";

/** When each picture rises over the one before it, as a share of the hero scroll. */
const RISE = [
  { id: "plinth", from: 0.17, to: 0.23 },
  { id: "frame", from: 0.28, to: 0.43 },
  { id: "brick", from: 0.47, to: 0.6 },
  { id: "finished", from: 0.65, to: 0.81 },
] as const;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const photo = "object-cover object-[72%_50%]";

function Title({ as: Tag = "h1", ...rest }: { as?: "h1" | "p" } & React.ComponentProps<"div">) {
  return (
    <div {...rest} className={`absolute inset-x-pad top-22 min-[821px]:right-auto min-[821px]:top-[clamp(96px,15vh,170px)] min-[821px]:max-w-[min(44vw,680px)] ${rest.className ?? ""}`}>
      <Tag className="display text-[clamp(46px,14.5vw,92px)] min-[821px]:text-[clamp(50px,7.6vw,132px)]">From drawing<br />to building.</Tag>
      <p className="mt-4 max-w-[34ch] leading-normal min-[821px]:mt-6 min-[821px]:text-[clamp(17px,1.35vw,21px)]">House design, structural engineering and construction in Kolhapur, under one name.</p>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), build = useRef<HTMLDivElement>(null);
  const day = useRef<HTMLDivElement>(null), sketch = useRef<HTMLDivElement>(null), title = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null), percent = useRef<HTMLElement>(null), bar = useRef<HTMLElement>(null);
  const layers = useRef<Record<string, HTMLImageElement | null>>({});
  const drawn = useRef(-1);
  const [stage, setStage] = useState(-1);
  const [night, setNight] = useState(true);
  const still = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4, restDelta: 0.0002 });

  const show = useCallback((value: number) => {
    const el = root.current;
    if (!el || !day.current || !sketch.current || !title.current || !canvas.current || !build.current || !shade.current) return;
    const p = still ? 1 : value, phone = innerWidth <= 820;

    // 1. The finished photo wipes away to its own line drawing, which fades to paper.
    const wipe = smooth(seg(p, 0.006, 0.052)), ink = seg(p, 0.06, 0.095);
    day.current.style.clipPath = `inset(0 0 0 ${wipe * 100}%)`;
    day.current.style.visibility = wipe < 1 ? "visible" : "hidden";
    sketch.current.style.opacity = String(1 - ink);
    sketch.current.style.visibility = ink < 1 ? "visible" : "hidden";
    const t = still ? 1 : 1 - seg(p, 0.055, 0.1);
    title.current.style.opacity = String(t);
    title.current.style.transform = `translateY(${(1 - t) * -30}px)`;
    title.current.style.visibility = t ? "visible" : "hidden";

    // 2. The floor plan is drawn.
    const d = seg(p, 0.06, 0.15);
    if (d !== drawn.current) drawPlan(canvas.current, (drawn.current = d), phone, getComputedStyle(el).getPropertyValue("--font-plex") || "monospace");

    // 3. The house goes up, then its lights come on.
    RISE.forEach(({ id, from, to }, i) => {
      const img = layers.current[id], k = seg(p, from, to), next = RISE[i + 1];
      if (!img) return;
      img.style.visibility = k && !(next && p >= next.to) ? "visible" : "hidden";
      if (i) img.style.setProperty("--v", `${k * 114}%`); else img.style.opacity = String(k);
    });
    const dusk = layers.current.dusk, lights = smooth(seg(p, 0.86, 0.94)), on = seg(p, 0.17, 0.23);
    if (dusk) { dusk.style.opacity = String(lights); dusk.style.visibility = lights ? "visible" : "hidden"; }
    build.current.style.setProperty("--z", String(lerp(1, 1.05, seg(p, 0.17, 1))));
    shade.current.style.opacity = String(on);
    canvas.current.style.opacity = String(1 - on);

    if (percent.current) percent.current.textContent = `${Math.round(p * 100)}%`;
    if (bar.current) bar.current.style.width = `${p * 100}%`;
    setStage(stages.reduce((found, s, i) => (p >= s.at ? i : found), 0) || (p > 0.1 ? 0 : -1));
    const dark = wipe < 0.35 || (on > 0.5 && !phone);
    setNight(dark);
    setHomeTone(el.getBoundingClientRect().bottom < 70 ? "solid" : dark ? "over" : "clear");
  }, [still]);

  useMotionValueEvent(progress, "change", show);
  // The spring settles before the hero leaves the screen, so the header also listens to the raw scroll.
  useEffect(() => {
    const redraw = () => { drawn.current = -1; show(progress.get()); };
    const leave = () => { if (root.current && root.current.getBoundingClientRect().bottom < innerHeight) show(progress.get()); };
    document.fonts.ready.then(redraw);
    addEventListener("resize", redraw); addEventListener("scroll", leave, { passive: true });
    return () => { removeEventListener("resize", redraw); removeEventListener("scroll", leave); };
  }, [progress, show]);
  useIsoLayoutEffect(() => { progress.jump(scrollYProgress.get()); show(scrollYProgress.get()); return () => setHomeTone("over"); }, [progress, scrollYProgress, show]);

  const layer = (id: string) => (node: HTMLImageElement | null) => { layers.current[id] = node; };
  const current = stages[Math.max(0, stage)];

  return (
    <section ref={root} className="relative h-[620vh] motion-reduce:h-svh" aria-label="A house going from drawing to finished building">
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden />
        <div ref={build} aria-hidden className="absolute inset-x-0 bottom-26 h-[min(134vw,60svh)] overflow-hidden min-[821px]:inset-0 min-[821px]:h-auto">
          {[...RISE.map((r) => r.id), "dusk"].map((id) => (
            <Image key={id} ref={layer(id)} src={`/images/house/${id}.webp`} alt="" fill loading="eager" sizes="(max-width: 820px) 160vh, 100vw"
              className={`${photo} invisible origin-[72%_70%] scale-(--z) ${id === "plinth" || id === "dusk" ? "" : "rise"}`} />
          ))}
        </div>
        <div ref={shade} aria-hidden className="absolute inset-0 opacity-0">
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(14,20,32,.58),rgba(14,20,32,.24)_32%,transparent_52%),linear-gradient(rgba(14,20,32,.5),transparent_18%,transparent_66%,rgba(14,20,32,.62))] min-[821px]:block" />
          <p className="absolute bottom-28 left-pad font-mono text-[13px] text-cream [text-shadow:0_1px_6px_#000] min-[821px]:bottom-7.5 min-[821px]:[text-shadow:none]">Illustrative visual, not a completed project</p>
        </div>
        <div ref={sketch} aria-hidden className="absolute inset-0">
          <Image src="/images/house/sketch.webp" alt="" fill loading="eager" sizes="(max-width: 820px) 160vh, 100vw" className={photo} />
        </div>
        <Title ref={title} className={still ? "text-cream" : ""} />
        <div ref={day} aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/house/finished.webp" alt="" fill preload fetchPriority="high" sizes="(max-width: 820px) 160vh, 100vw" className={photo} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,24,40,.85),rgba(16,24,40,.55)_55%,rgba(16,24,40,.1)_75%,rgba(16,24,40,.6))] min-[821px]:bg-[linear-gradient(90deg,rgba(16,24,40,.82),rgba(16,24,40,.5)_45%,rgba(16,24,40,.08)_75%),linear-gradient(rgba(16,24,40,.55),transparent_20%,transparent_75%,rgba(16,24,40,.6))]" />
          <Title as="p" className="text-cream" />
        </div>
        {!still && (
          <div aria-hidden className={`absolute inset-x-pad top-23 h-30 min-[821px]:right-auto min-[821px]:top-auto min-[821px]:bottom-[clamp(120px,16vh,150px)] min-[821px]:w-[min(40vw,520px)] ${night ? "text-cream" : "text-ink"}`}>
            {stages.map((s, i) => (
              <div key={s.id} className={`absolute top-0 transition duration-500 min-[821px]:top-auto min-[821px]:bottom-0 ${i === stage ? "" : "translate-y-3.5 opacity-0"}`}>
                <b className="display block text-[clamp(30px,3.6vw,58px)]">{s.title}</b>
                <p className="mt-3 max-w-[34ch] leading-snug text-pretty">{s.line}</p>
              </div>
            ))}
          </div>
        )}
        <dl aria-hidden className={`absolute inset-x-pad bottom-4.5 flex border-[1.5px] border-current transition-colors duration-500 min-[821px]:left-auto min-[821px]:bottom-7 ${night ? "text-cream" : "text-ink"}`}>
          <div className="min-w-0 flex-1 px-3 pt-2 pb-2.5 min-[821px]:min-w-52 min-[821px]:px-4.5">
            <dt className="font-mono text-[13px]">Stage</dt><dd className="font-semibold">{current.title}</dd>
          </div>
          <div className="min-w-0 flex-1 border-l-[1.5px] border-current px-3 pt-2 pb-2.5 min-[821px]:min-w-52 min-[821px]:px-4.5">
            <dt className="font-mono text-[13px]">Progress</dt><dd className="font-semibold tabular-nums" ref={percent}>0%</dd>
            <i className="mt-1 block h-1 bg-current/25"><em ref={bar} className="block h-full w-0 bg-red" /></i>
          </div>
        </dl>
      </div>
    </section>
  );
}
