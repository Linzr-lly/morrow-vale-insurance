# Morrow & Vale Insurance — 交付说明

按提示词规格完整实现的**独立静态三页站**，与现有 AI 客服前端并存，互不影响。

## 技术栈与合规

- Vite 5 + React 18 + TypeScript + Tailwind CSS 3.4
- Motion（`motion/react`）、lucide-react、@fontsource/fraunces、@fontsource/public-sans
- 无后端、无 API、无表单提交、无 localStorage、无外部请求
- 产物：`dist/` 2.8 MB，3 个 HTML 入口，6 张本地图片，0 sourcemap，无 `src/` 复制，无 CDN/Google Fonts

## 三页

| 文件 | 内容 |
|------|------|
| `index.html` | 主视觉+快速开始、三条保障路径、工作流程、3 位虚构代理人、示例评价、理赔预览、共享页脚 —— 8 区块 |
| `quote.html` | 介绍+隐私条、三步报价向导（分支字段/验证/焦点管理）、本地摘要（复制/打印/重置）—— 3 区块 |
| `claims.html` | 主视觉、首要步骤、按保障类型的文件标签页、流程+FAQ 手风琴、联系条带 —— 5 区块 |

## 中英双语

- 页眉右侧有 **EN / 中文** 切换按钮，三页共享；切换即时生效，偏好存 `localStorage`（键 `mv-lang`，**只存语言，不存报价答案**）
- 切换时同步更新 `<html lang>`（en / zh-CN）与浏览器标题
- `src/content.ts`（英文，规范结构）+ `src/content.zh.ts`（中文，结构一一对应）；`src/i18n.tsx` 统一成 `SiteContent` 并以 `Widen` 类型消除 `as const` 字面量限制
- **表单选项底层 value 保持英文稳定标识**（Home/Auto/Life、Yes/No…），只翻译 label——切换语言不会破坏已填答案；摘要按当前语言渲染字段名与选项值
- 中文标题用 Fraunces/Public Sans → 系统中文字体回退（宋体/微软雅黑/苹方），无乱码；图片 alt、评价、FAQ、免责声明全部本地化

## 关键设计

- **内容集中**：所有可见文案、示例数据、图片路径、联系方式在 `src/content.ts`（英文）与 `src/content.zh.ts`（中文），换变量只改这两处
- **品牌派生**：`src/lib/brand.ts` 由 slug 派生保留的 `.example` 邮箱（去掉连字符）
- **报价逻辑**：`src/lib/quote.ts` 纯函数——查询解析（无效值默认 home/none）、分支字段、分步验证、摘要格式化、重置
- **无障碍**：skip link、aria-current、语义化 tablist（方向键+Home/End）、手风琴 aria-expanded、错误摘要+焦点定位、aria-live 反馈、可见焦点环
- **动效**：Motion 区块显现/主视觉 clip-path/步骤过渡/移动导航/手风琴；`prefers-reduced-motion` 下移除变换但保留全部内容与交互

## 验证结果

| 验证 | 结果 |
|------|------|
| `npm run build`（tsc -b + vite build） | ✅ |
| 产物合规（<20MB / 无 sourcemap / 无 src 复制 / 无外链 / 6 图） | ✅ |
| 桌面 1440×900 三页截图（reduced-motion 最终态） | ✅ 无横向溢出 |
| 移动端真实视口三页（CDP 390×844） | ✅ scrollWidth=innerWidth，零溢出 |
| 交互冒烟 `_interaction_check.py` | ✅ **21/21**（报价预选/验证/三步/摘要/无价格/无效值默认/标签页方向键/FAQ） |
| 双语联调 `_bilingual_check.py` | ✅ **44/44**（EN/中文切换、持久化、lang/title 同步、三页中英文案、中文报价全流程、切回英文答案保留、EN/中文×三页无溢出无错误） |
| 控制台错误 | ✅ 无 |

验证截图：`_rm_index_final.png`、`_rm_quote_1440x900.png`、`_rm_claims_1440x900.png` 等（工作区根目录）。

## 报价摘要提交（连接 agent-service）

摘要完成后新增显式「提交摘要」区——**默认不发送**，用户主动点击才提交；提交后显示回执编号，不回显摘要正文。

- 后端接口：`POST http://127.0.0.1:8001/api/v1/quote-submissions`，来自 `agent-service`（需先启动后端并按其 README 建表）
- 前端配置：复制 `.env.example` 为 `.env`，`VITE_API_BASE` 指向后端（默认 `http://127.0.0.1:8001/api/v1`）
- 只发送演示用稳定标识答案 + 文本摘要 + 语言，**不含姓名/邮箱/电话/出生日期/健康/VIN/支付信息**；后端 `extra=forbid` 二次拒绝夹带字段
- CORS：agent-service 已配置白名单（默认放行 5173/8899 本地来源），生产改 `CORS_ORIGINS` 为真实域名

**联调结果**：后端真实 SQLAlchemy 写入 + httpx ASGI `19/19`；前端 api.ts 真实代码 → 真实后端 `7/7`；浏览器点击提交 UI `8/8`。覆盖成功回执、中文回执、数据落库、敏感字段拒绝、非法枚举、注入式 zip、限速 429、默认不发送。

## 复现

```bash
cd insurance-agency-site
npm install
cp .env.example .env    # 可选：改后端地址
npm run build          # 产物在 dist/
npm run dev            # 开发预览
```

## 备注

- 品牌与全部数据均为虚构示例（Morrow & Vale、Alder Grove、(503) 555-0148、hello@morrowvale.example）；生产环境需替换为真实机构信息并移除示例评价标注。
- 六张图片与字体的来源、署名、许可证见 `ASSETS.md`。
