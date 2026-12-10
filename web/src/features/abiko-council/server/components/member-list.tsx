import { councilMembers, membersSource } from "../../shared/data/council-data";

/**
 * 議員名簿（住所・電話番号などの個人情報は載せない）
 */
export function MemberList() {
  return (
    <section id="members" className="flex flex-col gap-4 scroll-mt-28">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-mirai-text">議員名簿</h2>
        <p className="text-sm text-mirai-text-secondary">
          {membersSource.term}／{membersSource.asOf}・50音順
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {councilMembers.map((m) => (
          <li key={m.name} className="rounded-xl bg-white p-4 shadow-sm">
            <p className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-mirai-text">
                {m.name}
              </span>
              <span className="text-xs text-mirai-text-muted">{m.kana}</span>
              {m.role && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                  {m.role}
                </span>
              )}
            </p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-xs text-mirai-text-secondary">
              <dt>会派</dt>
              <dd>{m.group}</dd>
              <dt>政党</dt>
              <dd>{m.party}</dd>
              <dt>期数</dt>
              <dd>{m.terms}期</dd>
              <dt>委員会</dt>
              <dd>{m.committees}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <p className="text-xs text-mirai-text-subtle">
        出典：
        <a
          href={membersSource.url}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          我孫子市議会「議員名簿・議席表」
        </a>
      </p>
    </section>
  );
}
