# yishangpai

Vite + React 网站。

## 本地开发

```bash
npm install
npm run dev
```

## 工作流

- **CI**（`.github/workflows/ci.yml`）：每个 PR 和推送到 `main` 时运行 lint 与构建。
- **部署**（`.github/workflows/deploy.yml`）：推送到 `main` 后自动构建并发布到 GitHub Pages，也可在 Actions 页面手动触发。

推荐流程：从 `main` 拉新分支 → 开发 → 提 PR（CI 检查通过）→ 合并到 `main` → 自动部署。

## 自动化

- **Dependabot**（`.github/dependabot.yml`）：每周检查 npm 依赖、每月检查 Actions 版本，有更新时自动开 PR。
- **PR 模板**（`.github/pull_request_template.md`）：新建 PR 时自动填入检查清单。
