# Morrow & Vale Insurance

![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-latest-111111)
![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20中文-2E5B50)

一家**虚构**独立保险代理机构的中英双语静态站点：三条保障路径、三步报价摘要、理赔帮助。所有人物、评价、联系方式与数据均为演示示例，不构成任何保险报价或承保。

> 配套后端：[agent-service](https://github.com/Linzr-lly/agent-service) — 报价摘要可提交到该服务的匿名接口。

## 项目介绍

- **三页纯静态**：`index.html` / `quote.html` / `claims.html`，相对路径，可托管在任意静态服务器
- **中英双语**：页眉一键切换，偏好持久化；表单选项底层 value 稳定，切换语言不丢已填答案
- **报价摘要向导**：三步分支式表单（房屋 / 汽车 / 人寿），逐步校验、焦点管理、错误摘要
- **诚实的完成态**：摘要默认不发送；用户主动提交才 POST 到后端，且只传演示标识，不含个人身份信息
- **理赔指引**：首要步骤、按保障类型的文件清单标签页、一般流程与 FAQ 手风琴
- **可访问性与动效**：语义化 tablist / 手风琴、键盘操作、可见焦点、Motion 动效并尊重 `prefers-reduced-motion`
- **完全本地化资源**：字体、图片、图标均本地打包，无 CDN、无外部请求

## 架构

```mermaid
flowchart TB
    subgraph Pages["三页入口（共用 main.tsx）"]
        H[index.html · data-page=home]
        Q[quote.html · data-page=quote]
        C[claims.html · data-page=claims]
    end

    H & Q & C --> M[main.tsx 读取 data-page 渲染对应页面]
    M --> I[I18nProvider 语言上下文]
    I --> CT[content.ts / content.zh.ts 内容源]
    I --> SH[SiteHeader / SiteFooter 共享布局]
    I --> PG[HomePage / QuotePage / ClaimsPage]

    PG --> QW[QuoteWizard 三步向导]
    QW --> LQ[lib/quote.ts 校验 · 摘要 · 重置]
    QW --> API[api.ts 显式提交]
    API -->|POST /quote-submissions| BE[agent-service 后端]
    BE --> DB[(PostgreSQL)]
```

数据流：`content.ts`（英文）/ `content.zh.ts`（中文）集中所有文案 → `i18n.tsx` 组装为统一 `SiteContent` → 组件按当前语言读取；报价答案只存内存，切换语言仅改显示 label，底层 value 不变。

## 截图预览

| 首页 · 保障路径 | 报价向导 · 三步摘要 |
|---|---|
| ![首页](docs/index.png) | ![报价](docs/quote.png) |

理赔帮助：

![理赔](docs/claims.png)

## 快速开始

```bash
npm install
cp .env.example .env      # 可选：修改 VITE_API_BASE 指向你的后端
npm run dev               # 开发预览（默认 Vite 端口）
npm run build             # 构建，产物在 dist/
```

构建产物为静态文件，`base: './'`，可直接放到任意目录或静态托管服务。

### 连接后端（可选）

报价摘要的「提交」功能需要 [agent-service](https://github.com/Linzr-lly/agent-service)：

```bash
# 在 agent-service 目录
uv sync
python scripts/init_db.py     # 建表（含 quote_submissions）
uv run uvicorn app.main:app --host 127.0.0.1 --port 8001
```

前端 `.env` 中 `VITE_API_BASE` 默认 `http://127.0.0.1:8001/api/v1`。不启动后端时，报价向导的填写、校验、复制、打印、语言切换均正常，仅「提交」会提示连接失败。

## 项目结构

```text
insurance-agency-site/
├── index.html / quote.html / claims.html   # 三页入口（data-page 区分）
├── src/
│   ├── main.tsx              # 入口：按 data-page 渲染页面
│   ├── content.ts            # 英文内容源（规范结构）
│   ├── content.zh.ts         # 中文内容源（结构一一对应）
│   ├── i18n.tsx              # 语言上下文 / SiteContent / 持久化
│   ├── api.ts                # 报价摘要提交（可配置后端地址）
│   ├── lib/                  # brand / quote 逻辑 / clipboard
│   ├── components/           # 共享页眉页脚、向导、标签页、FAQ、语言按钮
│   └── pages/                # HomePage / QuotePage / ClaimsPage
├── public/images/            # 六张本地图片 + favicon.svg
├── docs/                     # README 截图
└── ASSETS.md / DELIVERY.md   # 资源许可 / 交付与验证详情
```

## 数据与隐私

- 所有机构、代理人、评价、地址为虚构示例；评价明确标注为演示文案
- 报价答案只保存在当前页面内存，**不写入 localStorage**，离开或重置即消失
- 提交仅发送：保障路径、演示邮编、语言、结构化答案标识、文本摘要；**不收集姓名、邮箱、电话、出生日期、健康信息、VIN 或支付信息**
- 摘要不是保险报价，不构成承保；提交只表示代理机构收到一份对话准备清单

## 验证

- `npm run build`：`tsc -b` + `vite build` 通过；`dist/` 约 2.8 MB，无 sourcemap、无 src 复制、无外链
- 双语联调：EN/中文切换、持久化、`lang`/标题同步、三页文案、中文报价全流程、切回英文答案保留、双语言 × 三页无溢出无错误（44/44）
- 提交联调：前端真实 `api.ts` → 真实后端 HTTP → 数据库落库；敏感字段拒绝、限速、双语回执均通过

详情见 `DELIVERY.md`。图片、字体、图标来源与许可证见 `ASSETS.md`。

---

General information only. No coverage is offered or bound by this static demonstration.
