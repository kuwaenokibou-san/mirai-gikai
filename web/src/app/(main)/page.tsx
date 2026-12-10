import { Container } from "@/components/layouts/container";
import {
  decemberSession,
  septemberSession,
} from "@/features/abiko-council/shared/data/council-data";
import { AboutAbikoGikai } from "@/features/abiko-council/server/components/about-abiko-gikai";
import { AbikoHero } from "@/features/abiko-council/server/components/abiko-hero";
import { CouncilSessionSection } from "@/features/abiko-council/server/components/council-session-section";
import { MemberList } from "@/features/abiko-council/server/components/member-list";

/**
 * みらい議会＠我孫子市 トップページ
 * 本家の「国会の法案一覧」の代わりに、我孫子市議会の定例会を議事の流れに沿って表示する
 * （データは features/abiko-council/shared/data/council-data.ts）
 */
export default function Home() {
  return (
    <>
      {/* トップの大きな画像（キャプション・出典つき） */}
      <AbikoHero />

      {/* ページ内リンク */}
      <Container>
        <nav aria-label="ページ内リンク" className="pt-6">
          <ul className="flex flex-wrap gap-2 text-sm font-bold">
            {[
              ["#latest", "最新の審議結果（9月議会）"],
              ["#current", "開会中（12月議会）"],
              ["#members", "議員名簿"],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-full bg-white px-4 py-2 text-primary-accent shadow-sm hover:bg-mirai-surface-grouped"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container>
        <div className="flex flex-col gap-16 py-10">
          {/* 審議結果まで出ている最新の定例会 */}
          <CouncilSessionSection session={septemberSession} anchorId="latest" />

          {/* 開会中の定例会 */}
          <CouncilSessionSection session={decemberSession} anchorId="current" />

          {/* 議員名簿 */}
          <MemberList />
        </div>
      </Container>

      <Container>
        <AboutAbikoGikai />
      </Container>
    </>
  );
}
