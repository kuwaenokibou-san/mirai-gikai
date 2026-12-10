/**
 * 会期の切り替えと URL の「#」（ハッシュ）をつなぐ純粋関数
 * 例: https://…/#session-r8-3 → 3月議会を表示する
 * （ハッシュ＝URLの#から後ろの部分。共有したリンクで同じ会期を開けるようにする）
 */

const PREFIX = "session-";

/** 会期IDからハッシュ（#なし）を作る */
export function sessionIdToHash(id: string): string {
  return `${PREFIX}${id}`;
}

/**
 * ハッシュから表示する会期IDを決める
 * 知らないIDや空のときは defaultId を返す
 */
export function resolveSessionId(
  hash: string,
  ids: readonly string[],
  defaultId: string
): string {
  const raw = hash.replace(/^#/, "");
  if (!raw.startsWith(PREFIX)) return defaultId;
  const id = decodeURIComponent(raw.slice(PREFIX.length));
  return ids.includes(id) ? id : defaultId;
}
