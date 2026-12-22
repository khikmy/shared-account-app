# shared-account-app

二人で使う共有口座の管理アプリ。Next.js 15 (App Router) + TypeScript + Tailwind CSS + Supabase、Vercel で公開。
機能・セットアップ・データモデルは `README.md` を参照。

## 起動・確認
- `npm run dev` → http://localhost:3000(`.claude/launch.json` の `dev`)。`APP_PASSWORD` でログインする。
- スマホでも使うので、画面を変えたらスマホ幅の表示も確認する。
- デザインは my-dividend-app に合わせている。

## 構成
- データの読み書き: `app/actions.ts`(Server Actions)。Supabase へのアクセスはサーバー側だけで行う。
- 金額計算・ダッシュボードの集計: `lib/calc.ts`(元の GAS のロジックを移植したもの)。計算を変えるときは、既存の数字が変わらないか確認する。
- 残高の未来推移の計算: `.claude/skills/balance-forecast`。
- 画面: `components/*Tab.tsx`(`MainApp.tsx` でタブを切り替える)。
- データを更新する処理を足したら、`DataSyncContext` の `notify()` を呼んで、他のタブも再読み込みさせる。
- テーブル変更: `sql/` に変更用の SQL(例: `add_budget_sort_order.sql`)を追加し、`sql/schema.sql` も合わせて直す。

## セキュリティ(公開リポジトリ)
- このリポジトリは公開されている。
- `SUPABASE_SERVICE_ROLE_KEY` はサーバー側だけで使う。`NEXT_PUBLIC_` を付けない。ブラウザ側のコードから Supabase を呼ばない。
- ログインの仕組み(`middleware.ts`、`lib/auth.ts`)を弱める変更をしない。
- `.env.local` はコミットしない。中身を表示しない。
- `git add -A` / `git add .` は使わず、コミットするファイルを指定して add する。
- 実際の取引・金額などのデータを、コード・`sql/seed_data.sql`・コミットメッセージ・PR の説明に書き写さない。
- ローカルで動かしても `.env.local` の Supabase につながる。データの追加・削除・一括更新や SQL の実行は、先に内容を見せて確認を取る。

## 作業の流れ
- `main` に直接コミットしない。作業ブランチ `yyyymmdd-種別/内容` を切る。
- ローカルで動作確認してから push し、PR を作る。マージはユーザーが行う。
- 確認できていないことは「未確認」と書く。
