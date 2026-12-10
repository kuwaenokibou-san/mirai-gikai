import { EXTERNAL_LINKS } from "@/config/external-links";

/**
 * 「みらい議会＠我孫子市とは」セクション
 * 本家の About / チームみらい紹介 の代わりに置く
 */
export function AboutAbikoGikai() {
  return (
    <section className="flex flex-col gap-4 py-10">
      <p className="text-sm font-bold text-primary-accent">
        みらい議会＠我孫子市とは
      </p>
      <h2 className="text-2xl font-bold leading-relaxed text-mirai-text">
        我孫子市議会での議論を
        <br />
        できる限りわかりやすく
      </h2>
      <p className="text-[15px] leading-[28px] text-mirai-text">
        みらい議会＠我孫子市は、オープンソースの「みらい議会」をもとに、我孫子市議会の定例会・一般質問・委員会の審査を、議事の流れに沿って紹介する非公式のサイトです。資料は我孫子市議会の公式サイトで公開されている情報を使っています。
      </p>
      <ol className="grid grid-cols-1 gap-3 text-sm md:grid-cols-4">
        {[
          ["1", "本会議", "市長が議案を提出し、説明します"],
          ["2", "一般質問", "議員が市政について質問します"],
          ["3", "委員会", "担当の委員会で議案を詳しく審査します"],
          ["4", "採決", "最終日の本会議で可決・否決が決まります"],
        ].map(([no, title, text]) => (
          <li key={no} className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs font-bold text-primary-accent">STEP {no}</p>
            <p className="mt-1 font-bold text-mirai-text">{title}</p>
            <p className="mt-1 text-mirai-text-secondary">{text}</p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-mirai-text-secondary">
        より詳しい情報は
        <a
          href={EXTERNAL_LINKS.ABIKO_MINUTES}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          我孫子市議会「定例会・臨時会情報」
        </a>
        や会議録をご覧ください。
      </p>
    </section>
  );
}
