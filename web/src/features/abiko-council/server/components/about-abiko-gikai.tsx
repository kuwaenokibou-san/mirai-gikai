import { EXTERNAL_LINKS } from "@/config/external-links";
import { StepLinks } from "../../client/components/step-links";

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
      {/* STEP 1〜4（押すと上の会期の該当部分へ移動） */}
      <StepLinks />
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
