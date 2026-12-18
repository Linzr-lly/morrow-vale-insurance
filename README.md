# Morrow & Vale Insurance

一家中英双语的虚构独立保险代理机构静态站点（Vite 5 + React 18 + TypeScript + Tailwind 3.4）。三页：首页保障路径、三步报价摘要、理赔帮助。全部数据为虚构示例。

## 特性

- 三页纯静态站（`index.html` / `quote.html` / `claims.html`），相对路径，可任意静态托管
- 中英双语切换，偏好持久化，表单选项稳定 value 保证切换不丢答案
- 报价摘要默认不发送；用户主动提交时 POST 到 `agent-service` 后端（匿名、无敏感字段）
- Motion 动效 + `prefers-reduced-motion`；语义化标签页/手风琴/焦点管理
- 本地字体与图片，无 CDN、无外部请求

## 运行

```bash
npm install
cp .env.example .env      # 可选：改 VITE_API_BASE
npm run dev               # 开发
npm run build             # dist/ 静态产物
```

提交功能需要后端：启动 `agent-service` 并建表（`schema.sql` 含 `quote_submissions`），默认地址 `http://127.0.0.1:8001/api/v1`。

## 内容

所有文案在 `src/content.ts`（英文）与 `src/content.zh.ts`（中文）；图片、字体、图标来源与许可证见 `ASSETS.md`；交付与验证详情见 `DELIVERY.md`。
