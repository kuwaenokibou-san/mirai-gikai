import type { CouncilItem, ItemKind } from "../types";

/**
 * 定例会の議案を集計する純粋関数
 * トップページの「ひと目でわかる」数字に使う
 */
export type CouncilSummary = {
  total: number;
  /** 全会一致で決まった件数 */
  unanimous: number;
  /** 賛否が分かれた件数 */
  divided: number;
  /** 審議中の件数 */
  pending: number;
  /** 採決のない報告・撤回された件数 */
  noVote: number;
};

/** 採決をしない結果（報告のみ・撤回） */
const NO_VOTE_RESULTS = new Set<CouncilItem["result"]>([
  "報告のみ（採決なし）",
  "撤回",
]);

export function summarizeItems(items: CouncilItem[]): CouncilSummary {
  let unanimous = 0;
  let divided = 0;
  let pending = 0;
  let noVote = 0;
  for (const item of items) {
    if (NO_VOTE_RESULTS.has(item.result)) {
      // 採決がないものは「全会一致」に数えない
      noVote += 1;
    } else if (item.result === "審議中") {
      pending += 1;
    } else if ((item.no ?? 0) > 0) {
      // 反対が1人でもいれば「賛否が分かれた」とみなす
      divided += 1;
    } else {
      unanimous += 1;
    }
  }
  return { total: items.length, unanimous, divided, pending, noVote };
}

/** 賛否が分かれた議案だけを取り出す */
export function pickDividedItems(items: CouncilItem[]): CouncilItem[] {
  return items.filter((item) => (item.no ?? 0) > 0);
}

/** 種類ごとにまとめる（表示順は議案→報告→請願→陳情→発議案） */
const KIND_ORDER: ItemKind[] = ["議案", "報告", "請願", "陳情", "発議案"];

export function groupItemsByKind(
  items: CouncilItem[]
): { kind: ItemKind; items: CouncilItem[] }[] {
  return KIND_ORDER.map((kind) => ({
    kind,
    items: items.filter((item) => item.kind === kind),
  })).filter((group) => group.items.length > 0);
}

/** 「議案第7号」「陳情第9号の1」のような表示名 */
export function itemLabel(item: CouncilItem): string {
  return `${item.kind}第${item.number}号${item.suffix ?? ""}`;
}
