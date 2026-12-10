"use client";

import { Button } from "@/components/ui/button";

/** 議事の流れ（STEP 1〜4）。本文の各ブロックの data-step と対応する */
const STEPS = [
  { step: 1, title: "本会議", text: "市長が議案を提出し、説明します" },
  { step: 2, title: "一般質問", text: "議員が市政について質問します" },
  { step: 3, title: "委員会", text: "担当の委員会で議案を詳しく審査します" },
  { step: 4, title: "採決", text: "最終日の本会議で可決・否決が決まります" },
] as const;

/**
 * STEP 1〜4 のカード。押すと、いま表示している会期の該当部分へスクロールする
 * （会期はタブで切り替えるので、表示中のパネルの中から探す）
 */
export function StepLinks() {
  const jump = (step: number) => {
    const target = document.querySelector<HTMLElement>(
      `#sessions [role="tabpanel"]:not([hidden]) [data-step="${step}"]`
    );
    // 見つからないときは会期の切り替えタブへ移動する
    (target ?? document.getElementById("sessions"))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <ol className="grid grid-cols-1 gap-3 text-sm md:grid-cols-4">
      {STEPS.map(({ step, title, text }) => (
        <li key={step}>
          <Button
            type="button"
            variant="ghost"
            onClick={() => jump(step)}
            className="flex h-full w-full flex-col items-start justify-start gap-0 whitespace-normal rounded-xl bg-white p-4 text-left font-normal shadow-sm hover:bg-mirai-surface-grouped"
          >
            <span className="block text-xs font-bold text-primary-accent">
              STEP {step}
            </span>
            <span className="block mt-1 font-bold text-mirai-text">
              {title}
            </span>
            <span className="block mt-1 text-mirai-text-secondary">{text}</span>
            <span className="block mt-2 text-xs font-bold text-primary-accent underline">
              表示中の会期で見る
            </span>
          </Button>
        </li>
      ))}
    </ol>
  );
}
