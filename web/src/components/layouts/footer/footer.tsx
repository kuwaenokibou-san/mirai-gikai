"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { SITE_LAST_UPDATED, SITE_NEXT_UPDATE } from "@/config/site-update";
import { formatJapaneseDate } from "@/features/abiko-council/shared/utils/next-update-date";
import { isInterviewPage } from "@/lib/page-layout-utils";
import { routes } from "@/lib/routes";
import { policyLinks, primaryLinks } from "./footer.config";

export function Footer() {
  const pathname = usePathname();

  if (isInterviewPage(pathname)) {
    return null;
  }

  return (
    <footer className="bg-mirai-gradient text-slate-900">
      <div className="mx-auto flex w-full max-w-[500px] flex-col items-center px-6 py-14 pb-20 text-center">
        <FooterLogoSection />
        <FooterPrimaryLinks />
        <FooterPolicies />
        <FooterNotice />
        <FooterUpdateDates />
        <FooterCopyright />
      </div>
    </footer>
  );
}

function FooterLogoSection() {
  return (
    <div className="flex flex-col items-center text-center mb-9">
      <Link href={routes.home()} aria-label="みらい議会＠我孫子市 トップページ">
        <Image
          src="/img/logo.svg"
          alt="みらい議会＠我孫子市"
          width={150}
          height={128}
          className="h-auto"
        />
      </Link>
    </div>
  );
}

function FooterPrimaryLinks() {
  return (
    <nav aria-label="主要リンク" className="w-full mb-5">
      <ul
        className="
      flex flex-col items-center gap-3 text-[14px] font-semibold text-slate-800
      md:flex-row md:justify-center md:gap-5
      "
      >
        {primaryLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href as Route}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="transition-colors hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const policyLinkClassName =
  "transition-colors hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900";

function FooterPolicies() {
  return (
    <div className="flex flex-col items-center text-[12px] font-semibold text-slate-800 mb-5">
      <ul className="flex flex-wrap justify-center gap-x-2 gap-y-1">
        {policyLinks.map((policy, index) => (
          <li key={policy.label} className="flex items-center gap-2">
            {policy.file ? (
              <a href={policy.href} className={policyLinkClassName}>
                {policy.label}
              </a>
            ) : (
              <Link
                href={policy.href as Route}
                target={policy.external ? "_blank" : undefined}
                rel={policy.external ? "noreferrer" : undefined}
                className={policyLinkClassName}
              >
                {policy.label}
              </Link>
            )}
            {index < policyLinks.length - 1 ? <span>｜</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 免責文言とソースコード公開先（FORK_GUIDELINES の必須要件 5・6）
 */
function FooterNotice() {
  return (
    <div className="mb-5 flex flex-col items-center gap-2 text-[12px] leading-relaxed text-slate-800">
      <p className="font-bold">
        これは政党チームみらいが運営しているものではありません
      </p>
      <p>
        本サイトは我孫子市議会の公式サイトでもありません。資料は
        <a
          href={EXTERNAL_LINKS.ABIKO_COUNCIL}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          我孫子市議会の公式サイト
        </a>
        の公開情報をもとにしています。
      </p>
      <p>
        ソースコード公開先（AGPL-3.0）：
        <a
          href={EXTERNAL_LINKS.GITHUB_REPO}
          target="_blank"
          rel="noreferrer"
          className="underline break-all"
        >
          {EXTERNAL_LINKS.GITHUB_REPO}
        </a>
      </p>
      <p>
        fork 元：
        <a
          href={EXTERNAL_LINKS.UPSTREAM_REPO}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          team-mirai/mirai-gikai
        </a>
        （本家サービス：
        <a
          href={EXTERNAL_LINKS.UPSTREAM_SITE}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          みらい議会
        </a>
        ）
      </p>
    </div>
  );
}

/**
 * 最終更新日と次回更新予定日（web/src/config/site-update.ts で管理）
 */
function FooterUpdateDates() {
  return (
    <dl className="mb-5 flex flex-col items-center gap-1 text-[13px] font-semibold text-slate-800 md:flex-row md:gap-4">
      <div className="flex gap-1">
        <dt>最終更新日：</dt>
        <dd>
          <time dateTime={SITE_LAST_UPDATED}>
            {formatJapaneseDate(SITE_LAST_UPDATED)}
          </time>
        </dd>
      </div>
      <div className="flex gap-1">
        <dt>次回更新予定日：</dt>
        <dd>
          <time dateTime={SITE_NEXT_UPDATE}>
            {formatJapaneseDate(SITE_NEXT_UPDATE)}
          </time>
        </dd>
      </div>
    </dl>
  );
}

function FooterCopyright() {
  return (
    <div className="text-center text-sm font-medium text-slate-800">
      みらい議会＠我孫子市（Team Mirai「みらい議会」の fork 版・AGPL-3.0）
    </div>
  );
}
