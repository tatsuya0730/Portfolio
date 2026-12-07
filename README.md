# Portfolio

Node.js 22 LTS 推奨。

```sh
npm install
npm run dev
```

`npm run build` で静的サイトを `dist/` に出力します。

## GitHub Pages への公開

1. GitHubで公開リポジトリを作成し、このプロジェクトを `main` または `master` ブランチへ push します。
2. リポジトリの **Settings → Pages → Build and deployment** で、Sourceを **GitHub Actions** に設定します。
3. push後、**Actions** タブで `Deploy to GitHub Pages` の完了を確認します。

`.github/workflows/deploy.yml` がpush時にビルド・公開します。リポジトリ名に応じたベースパスを自動設定するため、プロジェクトサイトとユーザーサイトのどちらにも対応します。

作品データは `src/data/topics.ts`、経歴データは `src/data/experiences.ts`、トップページは `src/pages/index.astro`、スタイルは `src/styles/global.css` にあります。画像は `public/images/` に配置します。
