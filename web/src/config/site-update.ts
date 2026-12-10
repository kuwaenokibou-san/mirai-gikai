import { calcNextUpdateDate } from "@/features/abiko-council/shared/utils/next-update-date";

/**
 * サイトの更新日の設定（みらい議会＠我孫子市）
 *
 * データを更新したら LAST_UPDATED を書き換えるだけで、
 * フッターの「最終更新日」と「次回更新予定日」が自動で変わる。
 * 次回更新予定日のルール: 公開から1か月間は1週間後、その後は3か月後
 */
export const SITE_FIRST_PUBLISHED = "2026-12-10";
export const SITE_LAST_UPDATED = "2026-12-10";
export const SITE_NEXT_UPDATE = calcNextUpdateDate(
  SITE_FIRST_PUBLISHED,
  SITE_LAST_UPDATED
);
