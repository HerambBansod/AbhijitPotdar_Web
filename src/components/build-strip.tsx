import Image from "next/image";
import { stages, type StageId } from "@/content/stages";

/** The six build pictures in a row, with the stage a service belongs to shown in full. */
export function BuildStrip({ active }: { active: StageId }) {
  return (
    <ol className="grid grid-cols-3 gap-x-1.5 gap-y-5 min-[821px]:flex">
      {stages.map((s) => {
        const on = s.id === active;
        return (
          <li key={s.id} aria-current={on ? "step" : undefined} className={on ? "max-[820px]:order-first max-[820px]:col-span-3 min-[821px]:flex-[3.4]" : "min-[821px]:flex-1"}>
            <div className={`relative overflow-hidden min-[821px]:h-[clamp(240px,27vw,440px)] ${on ? "max-[820px]:aspect-3/2" : "opacity-55 max-[820px]:aspect-square"}`}>
              <Image src={s.image} alt="" fill sizes={on ? "(max-width: 820px) 92vw, 45vw" : "(max-width: 820px) 60vw, 40vw"} className="object-cover object-[74%_50%]" />
            </div>
            <p className={`mt-2.5 border-t-4 pt-2 leading-tight ${on ? "border-red font-semibold" : "border-line text-[14px] text-soft"}`}>{s.title}</p>
          </li>
        );
      })}
    </ol>
  );
}
