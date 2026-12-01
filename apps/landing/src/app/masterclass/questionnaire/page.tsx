import type { Metadata } from "next";
import { masterclass } from "@/content/masterclass";
import { FunnelHeader } from "../_components/blocks";
import { Quiz } from "../_components/quiz";

export const metadata: Metadata = { title: masterclass.quiz.meta.title, robots: { index: false } };

export default function MasterclassQuiz() {
  return (
    <div className="bd-sky flex-1 border-b-[3px] border-ink">
      <FunnelHeader home={masterclass.home} />
      <main className="mx-auto w-full max-w-2xl px-4 pt-2 pb-20 sm:pt-6">
        <Quiz />
      </main>
    </div>
  );
}
