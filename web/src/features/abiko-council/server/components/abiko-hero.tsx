import Image from "next/image";
import { CURRENT_HERO_IMAGE } from "@/config/hero-image";

/**
 * トップの大きな画像（我孫子らしい風景）と、キャプション・出典
 * 画像の差し替えは web/src/config/hero-image.ts で行う
 */
export function AbikoHero() {
  const hero = CURRENT_HERO_IMAGE;
  return (
    <section aria-label="トップ画像" className="pt-24 md:pt-28">
      <figure className="relative mx-auto max-w-[1440px] px-3">
        <div className="relative h-[52vh] min-h-[320px] w-full overflow-hidden rounded-2xl">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* 文字を読みやすくするための下側の影 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-10">
            <p className="text-sm font-bold tracking-widest">
              我孫子市議会をわかりやすく
            </p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight md:text-5xl">
              みらい議会＠我孫子市
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed md:text-base">
              定例会でどんな議案が出され、委員会でどう審査され、どう決まったのか。
              議員の一般質問とあわせて、議事の流れに沿って紹介します。
            </p>
          </div>
          {hero.aiGenerated && (
            <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
              AIが生成した画像です
            </span>
          )}
        </div>
        <figcaption className="mt-2 flex flex-col gap-0.5 px-1 text-xs text-mirai-text-secondary md:flex-row md:justify-between">
          <span>{hero.caption}</span>
          <span>
            出典：
            {hero.creditUrl ? (
              <a
                href={hero.creditUrl}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                {hero.credit}
              </a>
            ) : (
              hero.credit
            )}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
