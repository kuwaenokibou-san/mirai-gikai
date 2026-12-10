"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  resolveSessionId,
  sessionIdToHash,
} from "../../shared/utils/session-hash";

/** タブ1つ分（中身はサーバー側で作ったものを受け取る） */
export type SessionPanel = {
  id: string;
  /** タブに出す短い名前（例：3月議会） */
  label: string;
  status: "開会中" | "閉会";
  content: ReactNode;
};

/**
 * 会期の切り替え（タブ）
 * - ボタンを押すと、その会期の内容だけを表示する
 * - URLの「#session-◯◯」と連動するので、リンクを共有すると同じ会期が開く
 * - 全会期の内容はHTMLに入っていて、表示していないものは hidden で隠すだけ
 *   （検索エンジンや、JavaScriptが動かない環境でも内容が読めるように）
 */
export function SessionSwitcher({
  panels,
  defaultId,
}: {
  panels: SessionPanel[];
  defaultId: string;
}) {
  const [activeId, setActiveId] = useState(defaultId);

  // ページを開いたとき・戻る/進むでURLの#が変わったときに、表示する会期を合わせる
  useEffect(() => {
    const ids = panels.map((p) => p.id);
    const sync = () =>
      setActiveId(resolveSessionId(window.location.hash, ids, defaultId));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [panels, defaultId]);

  const select = (id: string) => {
    setActiveId(id);
    // 履歴を増やさずにURLの#だけ書き換える（画面はスクロールさせない）
    window.history.replaceState(null, "", `#${sessionIdToHash(id)}`);
  };

  return (
    <div id="sessions" className="flex flex-col gap-6 scroll-mt-28">
      <div className="flex flex-col gap-2">
        <h2 className="text-sm font-bold text-mirai-text-secondary">
          会期を選ぶ（令和8年）
        </h2>
        <div
          role="tablist"
          aria-label="会期の切り替え"
          className="flex flex-wrap gap-2"
        >
          {panels.map((panel) => {
            const selected = panel.id === activeId;
            return (
              <Button
                key={panel.id}
                type="button"
                role="tab"
                id={`tab-${panel.id}`}
                aria-selected={selected}
                aria-controls={`panel-${panel.id}`}
                variant={selected ? "default" : "outline"}
                size="sm"
                onClick={() => select(panel.id)}
                className={cn(!selected && "border-mirai-border")}
              >
                {panel.label}
                {panel.status === "開会中" && (
                  <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground">
                    開会中
                  </span>
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {panels.map((panel) => (
        <div
          key={panel.id}
          role="tabpanel"
          id={`panel-${panel.id}`}
          aria-labelledby={`tab-${panel.id}`}
          hidden={panel.id !== activeId}
        >
          {panel.content}
        </div>
      ))}
    </div>
  );
}
