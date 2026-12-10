# みらい議会＠我孫子市

> **これは政党チームみらいが運営しているものではありません。**
>
> 本リポジトリは [team-mirai/mirai-gikai](https://github.com/team-mirai/mirai-gikai)（AGPL-3.0）を fork し、
> **2026年12月10日** に我孫子市議会向け「みらい議会＠我孫子市」へ改変したものです（AGPL-3.0 第5条(a)に基づく改変の明示）。
>
> - サービス名・ロゴ・テーマカラー・トップ画像を [FORK_GUIDELINES.md](./FORK_GUIDELINES.md) に沿って変更
> - トップページを、我孫子市議会の定例会（議案・審議結果・一般質問・委員会審査・議員名簿）を議事の流れに沿って表示する内容に変更
>   - データ: `web/src/features/abiko-council/shared/data/council-data.ts`（出典: [我孫子市議会](https://www.city.abiko.chiba.jp/shisei/shigikai/index.html)）
> - フッターに免責文言・ソースコード公開先・最終更新日・次回更新予定日を表示
>   - 更新日の設定: `web/src/config/site-update.ts`（公開から1か月は1週間ごと、その後は3か月ごとに更新確認）
> - トップ画像: `web/src/config/hero-image.ts`（現在は AI が生成した画像。最初の実写は Wikimedia Commons のパブリックドメイン写真）
>
> ### 手元でアプリ本体（Next.js 版）を動かす（Supabase なし・トップページのみ）
>
> トップページは Supabase を使わないので、仮の設定だけで表示できます。
>
> 1. `web/.env.local` を作り、次を書く（値は仮のもの）
>    ```
>    NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54421
>    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=dummy-local-key
>    SUPABASE_URL=http://127.0.0.1:54421
>    SUPABASE_SECRET_KEY=dummy-local-secret
>    NEXT_PUBLIC_WEB_URL=http://localhost:3000
>    ```
> 2. `npx pnpm@10 install` → `npm --prefix web run dev` → http://localhost:3000
>
> 国会の法案ページ（`/bills` など）やAIチャットは本家の機能で、Supabase が必要です（下の「セットアップ」参照）。
>
> 公開ページ（静的版）: https://claude.ai/artifact/2gutbwTB4FcvSPJYHwgzvs （作り方は [static-preview/README.md](./static-preview/README.md)）
>
> 本家サービス: https://gikai.team-mir.ai/

---

# みらい議会（本家の README）

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/team-mirai-volunteer/mirai-gikai)
[![codecov](https://codecov.io/gh/team-mirai/mirai-gikai/branch/develop/graph/badge.svg)](https://codecov.io/gh/team-mirai/mirai-gikai)

## セットアップ

```bash
# Supabaseの起動
npx supabase start

# 環境変数の設定（必要に応じて.envの内容を変更してください）
cp .env.example .env

# パッケージインストール
pnpm install

# SupabaseのDB初期化, 開発用シードデータのセットアップ
pnpm db:reset

# サーバー起動
pnpm dev
```

## マイグレーション

```bash
# マイグレーションファイル生成
npx supabase migration new マイグレーション名

# マイグレーション実行 & 型ファイル更新
pnpm db:migrate
```

## Adminユーザーの作成

1. Supabase Studio上で Authentication > Add User からユーザーを作成
2. Supabase Studio上で以下のSQLを実行

```sql
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"roles": ["admin"]}'::jsonb
WHERE email = '<1で作成したユーザーのemail>';
```

> [!NOTE]
> ローカル開発環境では、`pnpm seed`（`pnpm db:reset` からも実行されます）によって `email: admin@example.com, password: admin123456` のAdminユーザーが作成されます。
> このAdminユーザーは `SUPABASE_URL` が localhost を指している場合のみ作成され、ホスト環境（staging・preview ブランチ等）には作成されません。
> メールアドレス・パスワードを変えたい場合は `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` を設定してください。

## Fork して独自サービスを運営する場合

本リポジトリを fork して独自にサービスを運営する場合は、[Fork ガイドライン](./FORK_GUIDELINES.md) を確認してください。本家サービスとの混同防止のため、ロゴ・カラー・サービス名称などの変更が必要です。
