import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { ProcessSteps } from "@/components/process-steps";

export const metadata: Metadata = { title: "Process", description: "How a house goes from a plot and a brief to drawings, structure, construction and handover." };

export default function Process() {
  return (
    <>
      <PageHead title="Six steps to a finished house."><p>Here is what happens at each step, and what is asked of you. If you only need drawings, the work can stop after step three.</p></PageHead>
      <ProcessSteps />
      <Closing title="Start with step one." action="Share your brief" />
    </>
  );
}
