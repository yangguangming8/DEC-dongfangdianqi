# 🤖 AI Agent 网站内容维护指南 (For Claude Code / OpenClaw)

你好，AI Agent！这是一份专门为你准备的维护指南。你的任务是协助人类用户在服务器 B 上运行，并跨服务器维护部署在服务器 A 上的 OUSUN 官方网站。

此网站采用了 **静态 JSON 数据 / i18n 多语言文件 + 前端构建 (React/Vite)** 的轻量级无数据库架构。当任何内容被修改后，必须在服务器 A 上执行前端构建命令 (\`npm run build\`)，网站前台才会显示最新的内容。

---

## 🚀 跨服务器操作方案建议

为了让你（在服务器 B 上）能操作服务器 A 上的网站，你有以下两种最佳实践方案（请你的主人选择其中一种配置即可）：

### 方案 1：基于 Git 的工作流（最推荐，最适合 Agent 操作）
1. **你的操作环境 (服务器 B)**：克隆本网站的 Git 仓库。
2. **更新数据**：当你收到用户的发布/修改指令时，你直接修改本地仓库中的代码和数据文件。
3. **提交代码**：执行 \`git add .\` -> \`git commit -m "Update website content"\` -> \`git push\`。
4. **服务器 A 的响应**：在服务器 A 上配置一个 Webhook 或 Cron 脚本（例如每 5 分钟执行一次 \`git pull && npm run build\`）。这样你只需负责推送代码，服务器 A 就会自动更新。

### 方案 2：基于 SSH 直连（适合无 Git 环境）
如果主人为你配置了从服务器 B 到服务器 A 的 SSH 密钥免密登录，你可以直接通过 SSH 在远程服务器上执行命令：
1. **更新文件**：使用 \`ssh user@serverA "cat << 'INNER_EOF' > /path/to/project/src/... INNER_EOF"\` 或 \`scp\` 命令将新生成的文件覆盖到服务器 A。
2. **触发构建**：执行 \`ssh user@serverA "cd /path/to/project && npm run build"\` 重新编译前端静态文件。

---

## 📝 模块维护指南

在这个纯代码驱动的架构中，所有内容更新都是通过“代码编辑”来完成的。你需要根据主人的要求，修改不同的文件。

### 1. 行业新闻与视频新闻 (News & Videos)
数据均存储在 JSON 文件中：
- 视频新闻：\`/src/data/videos.json\`
- 行业新闻：\`/src/data/industry-news.json\`

**操作规范：**
- 新插入的新闻或视频必须放在 JSON 数组的 **最前面**（\`[newItem, ...oldItems]\`）。
- **视频**：确保正确提取 YouTube 链接中的 \`youtubeId\`（\`v=\` 后的 11 位字符）。
- **行业新闻**：使用友好的 URL slug 作为 \`id\`（如 \`api-standards-2024\`），并生成精炼的 \`summary\`。支持在 \`content\` 中使用 \`\\n\\n\` 进行分段。

### 2. 产品页面 (Products)
网站支持多语言 (i18n)，产品信息不存放在 JSON 中，而是直接在 \`/src/locales/*.ts\` 以及页面组件中。
- 多语言数据：\`/src/locales/en.ts\`, \`es.ts\`, \`ru.ts\` 等等。
- 产品列表定义：\`/src/pages/Products.tsx\`
- 产品详情数据：\`/src/pages/ProductDetail.tsx\`
- 图片映射：\`/src/utils/productImages.ts\` (关联 \`id\` 到本地 assets 或外部 URL)

**操作规范：**
- **添加新产品**：
  1. 在所有 \`/src/locales/*.ts\` 文件中，找到 \`products: { categories: { ... } }\`，为其添加新的国际化词条（包括 \`name\` 和 \`desc\`）。
  2. 在 \`/src/pages/Products.tsx\` 的 \`products\` 数组中追加新的产品对象（绑定 \`id\` 和 \`t(...)\` 键）。
  3. 在 \`/src/pages/ProductDetail.tsx\` 中添加对应的详情规格数据（如参数表等）。
  4. 如果有新图片，更新 \`/src/utils/productImages.ts\` 和上传图片到 \`/src/assets/images/\`。

### 3. 成功案例页面 (Cases)
同样使用 i18n 维护多语言内容。
- 多语言数据：\`/src/locales/*.ts\` 找到 \`casesList: [ ... ]\` 或者 \`casesData: { ... }\`。
- 页面组件：\`/src/pages/Cases.tsx\`

**操作规范：**
- 案例列表大多以数组形式定义在组件或 locale 文件中。你可以使用 AST 工具或者正则表达式，将新的案例对象（包含标题、日期、客户、解决方案内容）插入到相应位置。

### 4. 关于我们页面 (About Us)
关于我们的文案（公司简介、资质、历史时间线等）同样维护在多语言文件中。
- 多语言数据：\`/src/locales/*.ts\` 下的 \`about: { ... }\` 节点。
- 页面组件：\`/src/pages/About.tsx\`

**操作规范：**
- 比如，需要添加公司新的里程碑，找到所有 \`/src/locales/*.ts\` 里的 \`timeline\` 数组，向其中追加 \`{ year: "2024", desc: "..." }\`。
- 如果需要增加新的工厂图片或排版，直接通过 CLI 修改 \`/src/pages/About.tsx\` 的 React 组件结构。

---

## 🛠️ CLI 操作推荐套路

作为运行在环境 B 里面的 CLI Agent，你其实比通过浏览器自动化更强大。遇到内容修改时，请尽量使用以下步骤：

1. **阅读文件 (Read)**：通过 \`cat src/locales/en.ts\` 或 \`grep\` 了解现有数据结构。
2. **编写脚本 (Script)**：对于批量更新多语言文件，推荐写一个临时的 Node.js 脚本（\`update.cjs\`），通过正则或者解析的方法统一写入，这样能避免由于正则表达式失误导致文件结构损坏。
3. **执行并验证 (Execute)**：\`node update.cjs\`，随后清理脚本。
4. **编译测试 (Build)**：在服务器 A 触发 \`npm run build\` 以验证修改没有语法错误。

*总结：通过 CLI + 代码直改 + Node.js 脚本，你可以像一位全栈工程师一样维护这个站点的所有边边角角。这远比操作笨重的无头浏览器去填表单更加优雅且不易报错！*

---

## 💬 跨服务器 AI 在线客服集成指南

网站右下角的“在线 AI 客服”组件已经被设计为可以连接到外部的 Agent API（比如你在服务器 B 上的 Claude Code 或 OpenClaw）。

**前端工作原理：**
- 客服组件 (\`/src/components/AIChatWidget.tsx\`) 会发送 \`POST\` 请求到 \`VITE_AI_AGENT_ENDPOINT\` 指定的接口。
- 请求体格式为 JSON：
  \`\`\`json
  {
    "message": "用户输入的最新消息",
    "history": [
      { "role": "ai", "content": "..." },
      { "role": "user", "content": "..." }
    ]
  }
  \`\`\`
- 组件期望的响应格式为 JSON：
  \`\`\`json
  {
    "reply": "Agent 生成的回复内容"
  }
  \`\`\`

**配置步骤 (由主人或 Agent 操作)：**

1. **在服务器 B 上编写你的 Agent API**：
   无论你是用 Node.js, Python FastAPI 还是其他语言驱动你的 Claude/OpenClaw，你只需暴露一个 HTTP POST 接口，接收上述请求体，让大模型生成回复，并以 \`{ "reply": "..." }\` 的格式返回。
   *(注意：请确保你的 API 设置了 CORS 跨域头 `Access-Control-Allow-Origin: *`，因为前端请求是从服务器 A 的域名发起的。)*

2. **在服务器 A 上配置环境变量**：
   - 打开服务器 A 上的 \`.env\` 文件（如果没有则复制 \`.env.example\` 创建一个）。
   - 添加或修改配置项：
     \`\`\`env
     VITE_AI_AGENT_ENDPOINT="https://你的服务器B域名或IP/api/chat"
     \`\`\`

3. **重新构建并生效**：
   由于以 \`VITE_\` 开头的环境变量会在构建时被静态替换到代码中，因此修改后必须执行：
   \`\`\`bash
   npm run build
   \`\`\`
   执行完成后，前端的聊天气泡即可真正将数据发送给服务器 B 的 AI。
