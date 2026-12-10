import { LinkButton } from "@/components/top/link-button";
import { EXTERNAL_LINKS } from "@/config/external-links";

/**
 * デスクトップメニュー: アクションボタン（サイドバー内）
 * みらい議会＠我孫子市: 寄附などチームみらい関連のボタンは外し、
 * 資料の出典（我孫子市議会）とソースコード公開先へのボタンを置く
 */
export function DesktopMenuActionButtons() {
  return (
    <div className="flex flex-col gap-3">
      <LinkButton
        href={EXTERNAL_LINKS.ABIKO_COUNCIL}
        icon={{
          src: "/icons/info-icon.svg",
          alt: "",
          width: 20,
          height: 20,
        }}
      >
        我孫子市議会（公式）
      </LinkButton>

      <LinkButton
        href={EXTERNAL_LINKS.GITHUB_REPO}
        icon={{
          src: "/icons/info-icon.svg",
          alt: "",
          width: 20,
          height: 20,
        }}
      >
        ソースコード（GitHub）
      </LinkButton>
    </div>
  );
}
