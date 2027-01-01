/** Title on the left, one short paragraph on the right, used at the top of inner pages. */
export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid items-end gap-x-12 gap-y-6 px-pad pt-[clamp(112px,11vw,176px)] pb-[clamp(32px,4.5vw,64px)] min-[821px]:grid-cols-[7fr_4fr]">
      <h1 className="display t-page">{title}</h1>
      <div className="max-w-[46ch]">{children}</div>
    </div>
  );
}
