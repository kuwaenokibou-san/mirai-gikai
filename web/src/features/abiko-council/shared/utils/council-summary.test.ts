import { describe, expect, it } from "vitest";
import type { CouncilItem } from "../types";
import {
  groupItemsByKind,
  itemLabel,
  pickDividedItems,
  summarizeItems,
} from "./council-summary";

const items: CouncilItem[] = [
  {
    kind: "議案",
    number: 1,
    title: "A",
    result: "全会一致で可決",
    yes: 22,
    no: 0,
  },
  {
    kind: "議案",
    number: 2,
    title: "B",
    result: "賛成多数で可決",
    yes: 20,
    no: 1,
  },
  { kind: "陳情", number: 3, title: "C", result: "不採択", yes: 0, no: 21 },
  { kind: "請願", number: 4, title: "D", result: "審議中" },
  { kind: "報告", number: 5, title: "E", result: "報告のみ（採決なし）" },
  { kind: "議案", number: 6, title: "F", result: "撤回" },
];

describe("summarizeItems", () => {
  it("全会一致・賛否分かれ・審議中を数える", () => {
    expect(summarizeItems(items)).toEqual({
      total: 6,
      unanimous: 1,
      divided: 2,
      pending: 1,
      noVote: 2,
    });
  });
});

describe("pickDividedItems", () => {
  it("反対が1人以上の議案だけを返す", () => {
    expect(pickDividedItems(items).map((i) => i.number)).toEqual([2, 3]);
  });
});

describe("groupItemsByKind", () => {
  it("決まった順に種類ごとにまとめ、空の種類は省く", () => {
    expect(groupItemsByKind(items).map((g) => g.kind)).toEqual([
      "議案",
      "報告",
      "請願",
      "陳情",
    ]);
  });
});

describe("itemLabel", () => {
  it("議案第◯号の形にする", () => {
    expect(itemLabel(items[1])).toBe("議案第2号");
  });

  it("枝番があれば後ろにつける", () => {
    expect(itemLabel({ ...items[2], number: 9, suffix: "の1" })).toBe(
      "陳情第9号の1"
    );
  });
});
