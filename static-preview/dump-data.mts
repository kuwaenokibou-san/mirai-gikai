// web/src のデータ（council-data.ts）と更新日を JSON に書き出す（公開ページ用）
// 使い方: node static-preview/dump-data.mts web/src > static-preview/data.json
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const src = resolve(process.argv[2] ?? "web/src");
const load = (p: string) => import(pathToFileURL(resolve(src, p)).href);

const data = await load("features/abiko-council/shared/data/council-data.ts");
const util = await load("features/abiko-council/shared/utils/next-update-date.ts");

// web/src/config/site-update.ts と同じ日付にすること
const FIRST_PUBLISHED = "2026-12-10";
const LAST_UPDATED = "2026-12-10";

console.log(
  JSON.stringify({
    sep: data.septemberSession,
    dec: data.decemberSession,
    members: data.councilMembers,
    ms: data.membersSource,
    last: LAST_UPDATED,
    next: util.calcNextUpdateDate(FIRST_PUBLISHED, LAST_UPDATED),
  })
);
