/**
 * トップページの大きな画像（ヒーロー画像）の設定
 *
 * 画像を差し替えるときは、ここだけを書き換えればよい。
 * caption（キャプション）と credit（出典）は必ず表示する。
 */
export type HeroImage = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  creditUrl?: string;
  /** 生成AIで作った画像なら true（「AIが生成した画像です」と表示する） */
  aiGenerated: boolean;
};

/** 実写（パブリックドメイン）: 最初に載せた写真。差し替え後も記録として残す */
export const HERO_PHOTO: HeroImage = {
  src: "/img/abiko-hero-photo.jpg",
  alt: "我孫子市側から見た手賀沼。青空と白い雲が水面に映っている",
  caption: "我孫子市側から見た手賀沼（2013年9月撮影）",
  credit:
    "写真: EXECUTOR / Wikimedia Commons「Lake Tega.JPG」（パブリックドメイン）",
  creditUrl: "https://commons.wikimedia.org/wiki/File:Lake_Tega.JPG",
  aiGenerated: false,
};

/** 生成AIで作り直した画像（現在トップに表示中） */
export const HERO_AI_IMAGE: HeroImage = {
  src: "/img/abiko-hero-ai.jpg",
  alt: "朝の手賀沼と、水辺の葦、遠くの我孫子のまちなみを描いたイメージ画像",
  caption:
    "手賀沼の朝をイメージした画像です（実在の風景そのものではありません）",
  credit: "AIが生成した画像です（Claude が作成）",
  aiGenerated: true,
};

/** トップに表示する画像 */
export const CURRENT_HERO_IMAGE: HeroImage = HERO_AI_IMAGE;
