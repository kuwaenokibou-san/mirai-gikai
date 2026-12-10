/**
 * 次回更新予定日を計算する純粋関数
 *
 * ルール:
 * - 公開してから最初の1か月間は、最終更新日の「1週間後」
 * - それ以降は、最終更新日の「3か月後」
 *
 * 日付は "YYYY-MM-DD" の文字列で受け取り、同じ形式で返す
 * （タイムゾーンのずれを避けるため、UTC で計算する）
 */

/** "YYYY-MM-DD" を UTC の Date に変換する */
function parseDate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** Date を "YYYY-MM-DD" に変換する */
function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** n か月後の日付（月末は繰り上がらないように調整） */
function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + months);
  // その月の最終日を超えないようにする（例: 1/31 の1か月後 → 2/28）
  const lastDay = new Date(
    Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)
  ).getUTCDate();
  result.setUTCDate(Math.min(day, lastDay));
  return result;
}

/** n 日後の日付 */
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export function calcNextUpdateDate(
  firstPublished: string,
  lastUpdated: string
): string {
  const first = parseDate(firstPublished);
  const last = parseDate(lastUpdated);
  // 公開から1か月以内なら「週1回」の確認期間
  const weeklyUntil = addMonths(first, 1);
  if (last < weeklyUntil) {
    return formatDate(addDays(last, 7));
  }
  return formatDate(addMonths(last, 3));
}

/** "YYYY-MM-DD" を「2026年12月10日」の形に整える */
export function formatJapaneseDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}
