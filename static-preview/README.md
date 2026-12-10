# 公開用の静的ページ（みらい議会＠我孫子市）

Next.js 版（`web/`）は Supabase などのサーバーが必要なため、
同じデータ・同じ見た目の「1枚の HTML ページ」もここで作れるようにしています。
claude.ai の Artifact（共有ページ）として公開しているのはこのページです。

## 作り方

```bash
# 1) web/src のデータを JSON に書き出す（Node.js 22.6 以降）
node static-preview/dump-data.mts web/src > static-preview/data.json
# 2) HTML を組み立てる → static-preview/dist/index.html
python static-preview/build.py static-preview/data.json
```

## 更新するとき

1. `web/src/features/abiko-council/shared/data/council-data.ts` を書き換える
2. `web/src/config/site-update.ts` の `SITE_LAST_UPDATED` を更新日に書き換える
3. `static-preview/dump-data.mts` の `LAST_UPDATED` も同じ日付にする
4. 上の「作り方」でページを作り直し、公開ページを再公開・再共有する
