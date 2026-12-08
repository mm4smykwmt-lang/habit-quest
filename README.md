# Habit Quest — Life Management RPG

レスポンシブなPWA習慣管理アプリ。スマホ・PCに対応。初期状態ではブラウザ内に保存し、Supabase設定後はログインユーザーごとにクラウド同期します。

## 起動

ローカルファイルを直接開くのではなく、HTTPSまたはlocalhostで配信してください。例：

```bash
python -m http.server 8000
```

ブラウザで `http://localhost:8000` を開きます。PWAインストールにはHTTPS（localhostを除く）が必要です。

## クラウド同期を有効にする

1. Supabaseでプロジェクトを作成。
2. SQL Editorで `supabase-setup.sql` を実行。
3. Supabaseの Project URL と anon/public key を `app.js` 冒頭の `SUPABASE_URL` と `SUPABASE_ANON_KEY` に設定。
4. AuthenticationのURL Configurationで、公開後のサイトURLを設定。
5. HTTPSで公開してログインリンクをテスト。

`service_role` keyは絶対にブラウザ側へ置かないでください。公開キー（anon/publishable）だけを使用し、RLSを有効にしたままにしてください。

## 機能

- デイリークエストの追加・カテゴリ絞り込み・達成チェック
- EXP・レベル・ランク
- 知力・体力・健康・集中力・規律のステータス
- 連続達成日数、週間達成率、月間ミッション
- 実績バッジと達成履歴
- 長期目標ロードマップ
- JSONバックアップ／復元
- PWA対応、レスポンシブUI
- Supabase Authのメールリンク認証とユーザー別クラウド同期

## 注意

クラウド同期はSupabaseプロジェクトの作成・設定と、アプリのHTTPS公開が完了して初めて利用できます。設定前でもローカルモードで動作します。現段階では端末間の同時編集競合を自動マージする機能はありません。
