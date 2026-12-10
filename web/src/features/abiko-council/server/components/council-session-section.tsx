import type { ReactNode } from "react";
import type { CouncilSession } from "../../shared/types";
import {
  groupItemsByKind,
  pickDividedItems,
  summarizeItems,
} from "../../shared/utils/council-summary";
import { CouncilItemCard } from "./council-item-card";

/**
 * 定例会1回分を「議事の流れ」に沿って表示する
 * STEP 1 本会議に議案が出される → STEP 2 一般質問 → STEP 3 委員会で審査 → STEP 4 本会議で採決
 * 各ブロックに data-step を付け、ページ下部の STEP 1〜4 から移動できるようにしている
 */
export function CouncilSessionSection({
  session,
  anchorId,
}: {
  session: CouncilSession;
  anchorId: string;
}) {
  const summary = summarizeItems(session.items);
  const divided = pickDividedItems(session.items);
  const groups = groupItemsByKind(session.items);

  return (
    <section id={anchorId} className="flex flex-col gap-6 scroll-mt-28">
      {/* 見出し */}
      <header className="flex flex-col gap-2">
        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
            session.status === "開会中"
              ? "bg-primary text-primary-foreground"
              : "bg-mirai-surface-muted text-mirai-text"
          }`}
        >
          {session.status}
        </span>
        <h2 className="text-2xl font-bold text-mirai-text">{session.name}</h2>
        <p className="text-sm text-mirai-text-secondary">
          会期：{session.period}
        </p>
      </header>

      {/* ひと目でわかる数字 */}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <SummaryTile label="案件の数" value={summary.total} />
        {summary.pending > 0 ? (
          <SummaryTile label="審議中" value={summary.pending} />
        ) : (
          <SummaryTile label="全会一致" value={summary.unanimous} />
        )}
        <SummaryTile label="賛否が分かれた" value={summary.divided} />
        <SummaryTile
          label="一般質問した議員"
          value={session.questions.length}
        />
      </ul>

      {/* STEP 1 */}
      <div data-step="1" className="flex flex-col gap-3 scroll-mt-28">
        <StepHeading step={1}>
          本会議に出された案件
          {session.status === "開会中" ? "（採決前）" : "（結果つき）"}
        </StepHeading>
        {groups.map((group) => (
          <details
            key={group.kind}
            className="rounded-xl bg-mirai-surface-grouped p-3"
          >
            <summary className="cursor-pointer text-sm font-bold text-mirai-text">
              {group.kind}（{group.items.length}件）
            </summary>
            <ul className="mt-3 flex flex-col gap-3">
              {group.items.map((item) => (
                <CouncilItemCard
                  key={`${item.kind}-${item.number}${item.suffix ?? ""}`}
                  item={item}
                />
              ))}
            </ul>
          </details>
        ))}
      </div>

      {/* STEP 2 */}
      <div data-step="2" className="flex flex-col gap-3 scroll-mt-28">
        <StepHeading step={2}>
          一般質問（本会議で議員が市政をただす）
        </StepHeading>
        {/* 臨時会などで一般質問がないときは、その旨を表示する */}
        {session.questions.length === 0 && (
          <p className="rounded-xl bg-white p-4 text-sm text-mirai-text-secondary shadow-sm">
            この会期には一般質問はありません。
          </p>
        )}
        <ul className="flex flex-col gap-2">
          {session.questions.map((q) => (
            <li
              key={`${q.date}-${q.member}`}
              className="rounded-xl bg-white p-4 shadow-sm"
            >
              <p className="text-sm">
                <span className="font-bold text-primary-accent">{q.date}</span>
                <span className="ml-2 font-bold text-mirai-text">
                  {q.member}議員
                </span>
                <span className="ml-2 text-xs text-mirai-text-muted">
                  {q.group}
                  {q.type ? `・${q.type}` : ""}
                </span>
              </p>
              {q.topics && (
                <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-mirai-text-secondary">
                  {q.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* STEP 3 */}
      <div data-step="3" className="flex flex-col gap-3 scroll-mt-28">
        <StepHeading step={3}>
          委員会での審査（議案ごとに担当の委員会で質疑）
        </StepHeading>
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-mirai-surface-grouped text-xs text-mirai-text-subtle">
              <tr>
                <th className="px-3 py-2">日付</th>
                <th className="px-3 py-2">委員会</th>
                <th className="px-3 py-2">審査した案件</th>
              </tr>
            </thead>
            <tbody>
              {session.committees.map((c) => (
                <tr
                  key={`${c.date}-${c.name}`}
                  className="border-t border-mirai-surface-muted"
                >
                  <td className="whitespace-nowrap px-3 py-2">{c.date}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-bold">
                    {c.name}
                  </td>
                  <td className="px-3 py-2">{c.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* STEP 4 採決（最終日の本会議） */}
      <div data-step="4" className="flex flex-col gap-3 scroll-mt-28">
        <StepHeading step={4}>採決（最終日の本会議）</StepHeading>
        {summary.pending > 0 ? (
          <p className="rounded-xl bg-white p-4 text-sm text-mirai-text-secondary shadow-sm">
            まだ採決は行われていません（会期の最終日に採決されます）。
          </p>
        ) : (
          <p className="rounded-xl bg-white p-4 text-sm text-mirai-text-secondary shadow-sm">
            全会一致 {summary.unanimous}件・賛否が分かれた {summary.divided}件
            {summary.noVote > 0 &&
              `・採決なし（報告・撤回） ${summary.noVote}件`}
            {divided.length === 0 && "。すべて全会一致で決まりました。"}
          </p>
        )}
        {divided.length > 0 && (
          <>
            <p className="text-sm font-bold text-mirai-text">
              賛否が分かれた案件
            </p>
            <ul className="flex flex-col gap-3">
              {divided.map((item) => (
                <CouncilItemCard
                  key={`${item.kind}-${item.number}${item.suffix ?? ""}`}
                  item={item}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      {/* 注記と出典 */}
      <div className="flex flex-col gap-2 text-xs leading-relaxed text-mirai-text-subtle">
        {session.notes?.map((n) => (
          <p key={n}>※{n}</p>
        ))}
        <p>
          ※「ひとことで」は件名をもとにAIが作成したやさしい説明です。正確な内容は出典をご確認ください。
        </p>
        <p className="font-bold">出典（我孫子市公式ウェブサイト）：</p>
        <ul className="flex flex-col gap-1">
          {session.sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="underline break-all"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 「STEP 1」などの小さなラベルつきの見出し（下の説明の STEP 1〜4 と対応） */
function StepHeading({
  step,
  children,
}: {
  step: number;
  children: ReactNode;
}) {
  return (
    <h3 className="flex flex-col gap-0.5 text-lg font-bold text-mirai-text">
      <span className="text-xs font-bold text-primary-accent">STEP {step}</span>
      <span>{children}</span>
    </h3>
  );
}

function SummaryTile({ label, value }: { label: string; value: number }) {
  return (
    <li className="rounded-xl bg-white p-4 text-center shadow-sm">
      <p className="text-3xl font-extrabold text-primary-accent">{value}</p>
      <p className="mt-1 text-xs font-bold text-mirai-text-secondary">
        {label}
      </p>
    </li>
  );
}
