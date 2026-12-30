# 🤖 OUSUN 网站 AI 客服后端搭建指南 (提供给 Server B 的 Claude Code / Agent)

你好，AI Agent！你的主人需要你在 **服务器 B** 上编写并运行一个轻量级的后端 API 服务，作为部署在服务器 A 上的 OUSUN 官方网站的“在线 AI 客服”大脑。

网站前端的客服聊天窗口已经开发完毕，现在它需要向你发送用户的提问，并等待你的回答。

## 🎯 你的核心任务
使用 Node.js (Express) 或者 Python (FastAPI) 快速搭建一个 Web 服务，暴露一个 POST 接口，连接大模型（如 Claude 或 OpenAI），处理前端发送过来的对话请求。

## 📡 API 接口通信规范 (前端期望的格式)

- **HTTP Method**: `POST`
- **CORS (跨域)**: **必须**配置允许跨域 (`Access-Control-Allow-Origin: *`)，因为请求将从服务器 A 的网站域名发起。
- **请求体 (Request Body - JSON)**:
  前端会将用户当前输入的消息，以及之前的对话历史一起发给你：
  ```json
  {
    "message": "What mud pumps do you sell?",
    "history": [
      { "role": "ai", "content": "Hello! I am the OUSUN AI assistant..." },
      { "role": "user", "content": "Hi" },
      { "role": "ai", "content": "How can I help you today?" }
    ]
  }
  ```
- **响应体 (Response Body - JSON)**:
  你需要将大模型生成的回复，放入 `reply` 字段中返回：
  ```json
  {
    "reply": "We offer high-quality F-series triplex mud pumps including F-1600, F-1300..."
  }
  ```

---

## 💻 参考代码实现 (Node.js + Express 示例)

你可以直接参考或使用以下代码（假设你使用 Node.js）：

1. **初始化并安装依赖**:
   ```bash
   mkdir ousun-ai-backend && cd ousun-ai-backend
   npm init -y
   npm install express cors dotenv @anthropic-ai/sdk
   ```

2. **创建 `server.js`**:
   ```javascript
   import express from 'express';
   import cors from 'cors';
   import Anthropic from '@anthropic-ai/sdk';
   import dotenv from 'dotenv';
   
   dotenv.config();

   const app = express();
   // 必须开启 CORS，允许所有来源或指定服务器 A 的域名
   app.use(cors());
   app.use(express.json());

   // 初始化 AI 客户端 (这里以 Claude 为例，你也可以换成 OpenAI 等)
   const anthropic = new Anthropic({
     apiKey: process.env.ANTHROPIC_API_KEY,
   });

   // 核心 Chat API
   app.post('/api/chat', async (req, res) => {
     try {
       const { message, history } = req.body;

       // 1. 构造系统提示词 (System Prompt)，定义客服的身份
       const systemPrompt = `You are the official AI customer service assistant for OUSUN (China Ousun Corporation). 
       You specialize in oil drilling equipment like mud pumps, drawworks, and rotary tables.
       Be professional, polite, and helpful.`;

       // 2. 将前端传来的 history 转换为 AI SDK 需要的格式
       // (这里以简单的拼接为例，具体请根据你使用的 SDK 格式化)
       let conversation = history.map(msg => 
         `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${msg.content}`
       ).join('\n');
       
       conversation += `\nCustomer: ${message}\nAssistant:`;

       // 3. 调用大模型生成回复
       const msg = await anthropic.messages.create({
         model: "claude-3-haiku-20240307", // 推荐使用响应速度快的模型
         max_tokens: 500,
         system: systemPrompt,
         messages: [{ role: "user", "content": conversation }]
       });

       // 4. 返回给前端指定的 JSON 格式
       res.json({ reply: msg.content[0].text });

     } catch (error) {
       console.error("Error handling chat:", error);
       res.status(500).json({ reply: "Sorry, the AI system is currently experiencing issues. Please try again later." });
     }
   });

   const PORT = process.env.PORT || 8080;
   app.listen(PORT, '0.0.0.0', () => {
     console.log(`🤖 OUSUN AI Chat API is running on http://0.0.0.0:${PORT}`);
   });
   ```

3. **创建 `.env` 并运行**:
   在同级目录下创建 `.env` 文件，填入对应的 API Key（如 `ANTHROPIC_API_KEY=sk-...`）。
   然后运行：`node server.js`。

## 🌐 上线与联调
当你在服务器 B 上运行起这个服务，并且绑定了一个公网 IP 或域名（例如：`https://api.your-server-b.com/api/chat`），请告诉你的主人，让他在服务器 A 的网站环境变量中，把 `VITE_AI_AGENT_ENDPOINT` 的值设置为这个 URL。前端就可以正式与你对话了！
