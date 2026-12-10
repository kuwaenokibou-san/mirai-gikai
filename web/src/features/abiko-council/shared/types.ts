/**
 * 我孫子市議会のデータ型（定例会・議案・一般質問・議員）
 * 資料は我孫子市議会の公式サイトから手作業で転記している
 */

/** 採決の結果区分 */
export type VoteResult =
  | "全会一致で可決"
  | "賛成多数で可決"
  | "全会一致で認定"
  | "賛成多数で認定"
  | "全会一致で同意"
  | "全会一致で採択"
  | "賛成多数で採択"
  | "全会一致で承認"
  | "不採択"
  | "撤回"
  | "報告のみ（採決なし）"
  | "審議中";

/** 議案の種類 */
export type ItemKind = "議案" | "報告" | "請願" | "陳情" | "発議案";

/** 議案などの1件分 */
export type CouncilItem = {
  kind: ItemKind;
  /** 議案第◯号 の ◯ */
  number: number;
  /** 「陳情第9号の1」の「の1」のような枝番 */
  suffix?: string;
  title: string;
  /** 件名から分かる範囲のやさしい説明（AIが件名をもとに作成） */
  plain?: string;
  /** 付託された委員会（委員会で質疑・審査されたもの） */
  committee?: string;
  result: VoteResult;
  /** 賛成・反対の人数（議長は採決に加わらない） */
  yes?: number;
  no?: number;
  /** 反対した議員 */
  against?: string[];
  /** 退席した議員 */
  left?: string[];
  /** 提出者（発議案など） */
  proposer?: string;
  /** 補足 */
  note?: string;
};

/** 一般質問の1人分 */
export type GeneralQuestion = {
  date: string;
  member: string;
  group: string;
  /** 代表質問 or 個人質問 */
  type?: "代表質問" | "個人質問";
  /** 大綱（大きな質問テーマ） */
  topics?: string[];
};

/** 委員会の開催予定・実績 */
export type CommitteeMeeting = {
  date: string;
  name: string;
  /** 付託された案件 */
  items: string;
};

/** 定例会1回分 */
export type CouncilSession = {
  id: string;
  name: string;
  /** 会期を切り替えるタブに出す短い名前（例：3月議会） */
  shortName: string;
  /** 開会日〜閉会日 */
  period: string;
  status: "開会中" | "閉会";
  items: CouncilItem[];
  questions: GeneralQuestion[];
  committees: CommitteeMeeting[];
  /** 出典ページ */
  sources: { label: string; url: string }[];
  notes?: string[];
};

/** 議員1人分（住所・電話などの個人情報は載せない） */
export type CouncilMember = {
  name: string;
  kana: string;
  group: string;
  party: string;
  terms: number;
  committees: string;
  role?: "議長" | "副議長";
};
