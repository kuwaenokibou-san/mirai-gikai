import { Container } from "@/components/layouts/container";
import { SessionSwitcher } from "@/features/abiko-council/client/components/session-switcher";
import {
  allSessions,
  DEFAULT_SESSION_ID,
} from "@/features/abiko-council/shared/data/council-data";
import { AboutAbikoGikai } from "@/features/abiko-council/server/components/about-abiko-gikai";
import { AbikoHero } from "@/features/abiko-council/server/components/abiko-hero";
import { CouncilSessionSection } from "@/features/abiko-council/server/components/council-session-section";
import { MemberList } from "@/features/abiko-council/server/components/member-list";

/**
 * みらい議会＠我孫子市 トップページ
 * 本家の「国会の法案一覧」の代わりに、我孫子市議会の定例会・臨時会を議事の流れに沿って表示する
 * ページ上部のタブで会期（2月臨時会・3月・6月・9月・12月議会）を切り替えられる
 * （データは features/abiko-council/shared/data/council-data.ts）
 */
export default function Home() {
  // 会期ごとの中身はサーバー側で作り、切り替え（タブ）だけをブラウザ側で行う
  const panels = allSessions.map((session) => ({
    id: session.id,
    label: session.shortName,
    status: session.status,
    content: (
      <CouncilSessionSection session={session} anchorId={`s-${session.id}`} />
    ),
  }));

  return (
    <>
      {/* トップの大きな画像（キャプション・出典つき） */}
      <AbikoHero />

      {/* みらい議会＠我孫子市とは（STEP 1〜4 つき）を最初に置く */}
      <Container>
        <AboutAbikoGikai />
      </Container>

      <Container>
        <div className="flex flex-col gap-16 pb-8">
          {/* 会期の切り替え＋選んだ会期の内容 */}
          <SessionSwitcher panels={panels} defaultId={DEFAULT_SESSION_ID} />

          {/* 議員名簿 */}
          <MemberList />
        </div>
      </Container>
    </>
  );
}
