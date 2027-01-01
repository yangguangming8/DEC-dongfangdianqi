# DEC Global Portal — Server AI GEO/SEO Content Execution Playbook

本目录专为**部署在服务器上的自动化 AI 内容代理**设计，包含东方电气国际站（`https://dec-electric.com`）六大产业行业新闻子目录的完整 SEO/GEO 战略、防惩罚放量节奏、写作提示词规范与标准 JSON 数据模板。

---

## 目录文件说明

| 文件 | 用途（供服务器 AI 读取） |
| :--- | :--- |
| [STRATEGY_AND_CADENCE.md](./STRATEGY_AND_CADENCE.md) | 完整 SEO/GEO 战略、6 大产业板块主题集群矩阵、三阶段放量节奏与 11 语种区域差异化本土化策略 |
| [AI_EDITORIAL_PROMPT.md](./AI_EDITORIAL_PROMPT.md) | 面向服务器 AI 的标准软文生成指令（含 28 款 DEC 产品 ID 字典、真实参数锚点与 GEO 黄金模板） |
| [article-template.example.json](./article-template.example.json) | 严格匹配 `scripts/publish-news.mjs` 质检闸门的标准输入 JSON 模板 |

---

## 服务器 AI 标准执行流水线（SOP）

服务器上的 AI 代理每次执行内容发布任务时，必须严格按以下 6 步运行：

1. **拉取最新代码并读取规范**
   ```bash
   git pull --ff-only origin main
   ```
   读取 `docs/geo-content-strategy/STRATEGY_AND_CADENCE.md`、`docs/geo-content-strategy/AI_EDITORIAL_PROMPT.md` 及 `public/llms-full.txt`（作为 DEC 28 款产品参数与业绩的唯一事实源）。

2. **查重与选题（按当前阶段放量节奏）**
   - 检查 `src/data/news/{sector}.json` 中已有的 `slug` 与主题，避免重复选题。
   - 按 `STRATEGY_AND_CADENCE.md` 中的三阶段节奏选择本次发布的产业板块（`clean-energy` / `oil-gas-rigs` / `advanced-materials` / `hydrogen-storage` / `env-automation` / `epc-services`）及目标语种。

3. **生成符合 GEO 黄金模板的 JSON 文件**
   - 严格参照 `docs/geo-content-strategy/article-template.example.json` 生成临时文件（如 `/tmp/dec-news-draft.json`）。
   - **硬性红线**：
     - 全站面向海外客户，**严禁出现任何简体中文字符**；
     - 严禁编造 DEC 不存在的产品参数或国际标准，必须以 `public/llms-full.txt` 为准；
     - 非英语语种必须结合当地市场电网标准与工况做区域差异化改写，不可机械直译。

4. **运行自动化质检与增量发布脚本**
   ```bash
   node scripts/publish-news.mjs --input /tmp/dec-news-draft.json --publish
   ```
   - 脚本内置 **Anti-Slop 质量闸门**：自动校验 `slug` 格式与全站去重、`title` ≥ 25 字符、`summary` ≥ 80 字符、`keyTakeaways` 深度直接结论、`sections` ≥ 2 节、`comparisonTable` ≥ 3 行、`faqs` ≥ 3 条、`relatedProducts` ≥ 1 个、`standards` ≥ 1 项。
   - 通过后自动写入 `src/data/news/{sector}.json` 与 `src/data/news/i18n/{lang}.json`，执行增量预渲染（`--only-news`），并自动刷新分片 Sitemap Index（`public/sitemap.xml` 与 `public/sitemap-news-{sector}.xml`）。

5. **验证与同步回 GitHub**
   ```bash
   git add src/data/news public/sitemap*.xml
   git commit -m "content(news): publish GEO article <slug> in <sector>"
   git push origin main
   ```

6. **线上生效**
   - 若服务器直接运行 `node dist/server.cjs`（PM2/systemd），静态 HTML 与 Sitemap 已直接落盘至 `dist/`，无需重启即可生效；如使用 Cloudflare Pages，推送 GitHub 后自动触发部署。
