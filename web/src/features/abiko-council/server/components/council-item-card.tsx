import type { CouncilItem } from "../../shared/types";
import { itemLabel } from "../../shared/utils/council-summary";

/** 結果ごとのバッジの色（色はテーマのトークンを使う） */
function resultBadgeClass(item: CouncilItem): string {
  // 審議中・報告のみ・撤回は灰色
  if (
    item.result === "審議中" ||
    item.result === "報告のみ（採決なし）" ||
    item.result === "撤回"
  )
    return "bg-mirai-surface-muted text-mirai-text";
  if (item.result === "不採択")
    return "bg-stance-against-badge-bg text-stance-against";
  if ((item.no ?? 0) > 0) return "bg-mirai-badge-yellow text-mirai-text";
  return "bg-primary text-primary-foreground";
}

/**
 * 議案1件分のカード
 * 件名・やさしい説明・付託委員会・結果・賛否を表示する
 */
export function CouncilItemCard({ item }: { item: CouncilItem }) {
  return (
    <li className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-primary-accent">
          {itemLabel(item)}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${resultBadgeClass(item)}`}
        >
          {item.result}
        </span>
        {item.yes !== undefined && item.no !== undefined && (
          <span className="text-xs text-mirai-text-muted">
            賛成{item.yes}・反対{item.no}
          </span>
        )}
      </div>
      <p className="mt-2 text-[15px] font-bold leading-relaxed text-mirai-text">
        {item.title}
      </p>
      {item.plain && (
        <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
          ひとことで：{item.plain}
        </p>
      )}
      <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mirai-text-subtle">
        {item.committee && (
          <div className="flex gap-1">
            <dt className="shrink-0">審査した委員会：</dt>
            <dd>{item.committee}</dd>
          </div>
        )}
        {item.proposer && (
          <div className="flex gap-1">
            <dt className="shrink-0">提出者：</dt>
            <dd>{item.proposer}議員</dd>
          </div>
        )}
        {item.against && item.against.length > 0 && (
          <div className="flex gap-1">
            <dt className="shrink-0">反対：</dt>
            <dd>{item.against.map((n) => `${n}議員`).join("、")}</dd>
          </div>
        )}
        {item.left && item.left.length > 0 && (
          <div className="flex gap-1">
            <dt className="shrink-0">退席：</dt>
            <dd>{item.left.map((n) => `${n}議員`).join("、")}</dd>
          </div>
        )}
        {item.note && (
          <div className="flex gap-1">
            <dt className="shrink-0">補足：</dt>
            <dd>{item.note}</dd>
          </div>
        )}
      </dl>
    </li>
  );
}
