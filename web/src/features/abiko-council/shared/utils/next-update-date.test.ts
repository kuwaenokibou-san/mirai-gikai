import { describe, expect, it } from "vitest";
import { calcNextUpdateDate, formatJapaneseDate } from "./next-update-date";

describe("calcNextUpdateDate", () => {
  it("公開日に更新したときは1週間後", () => {
    expect(calcNextUpdateDate("2026-12-10", "2026-12-10")).toBe("2026-12-17");
  });

  it("公開から1か月以内の更新は1週間後（年をまたぐ）", () => {
    expect(calcNextUpdateDate("2026-12-10", "2026-12-31")).toBe("2027-01-07");
  });

  it("公開からちょうど1か月たったら3か月後", () => {
    expect(calcNextUpdateDate("2026-12-10", "2027-01-10")).toBe("2027-04-10");
  });

  it("3か月後が存在しない日付のときは月末にそろえる", () => {
    expect(calcNextUpdateDate("2026-01-01", "2026-11-30")).toBe("2027-02-28");
  });
});

describe("formatJapaneseDate", () => {
  it("和文の日付に整える", () => {
    expect(formatJapaneseDate("2026-12-09")).toBe("2026年12月9日");
  });
});
