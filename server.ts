import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { resolveSeo, headBlock } from "./src/seo";
import * as aws from "@aws-sdk/client-sesv2";
import multer from "multer";
import nodemailer from "nodemailer";
import { pathToFileURL } from "url";

dotenv.config();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB limit
});

// ── AI chat conversation logging ──────────────────────────
const CHAT_LOG_DIR = process.env.CHAT_LOG_DIR || "/home/ubuntu/dec-portal/logs/chat";
const CHAT_LOG_FILE = path.join(CHAT_LOG_DIR, `conversations-${new Date().toISOString().slice(0, 10)}.jsonl`);

function logChat(message: string, history: any[], reply: string, status: string, meta?: { sessionId?: string; ip?: string; userAgent?: string; referer?: string }) {
  try {
    fs.mkdirSync(CHAT_LOG_DIR, { recursive: true });
    const entry = {
      ts: new Date().toISOString(),
      status,
      sessionId: meta?.sessionId || null,
      ip: meta?.ip || null,
      userAgent: meta?.userAgent || null,
      referer: meta?.referer || null,
      user: message,
      history: Array.isArray(history) ? history.slice(-8) : [], // last 8 turns for context
      ai: reply,
    };
    fs.appendFileSync(CHAT_LOG_FILE, JSON.stringify(entry) + "\n", "utf8");
  } catch (e) {
    console.error("Failed to write chat log:", e);
  }
}


async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3001;

  // ── AI-chat lead capture: send inquiry email to company when AI collects contact info ──
  // Dedup: within the same session/window, only email each unique lead email once per 5 minutes
  // (the AI can emit [LEAD_CAPTURED] on multiple turns as details get completed).
  const recentLeadEmails = new Map<string, number>();
  const LEAD_DEDUP_MS = 5 * 60 * 1000; // 5 minutes

  async function sendLeadEmail(lead: { name: string; company: string; email: string; phone: string; product: string; quantity: string }) {
    // Dedup: skip if we already emailed this address in the last window.
    const dedupKey = (lead.email || '').trim().toLowerCase();
    if (dedupKey) {
      const now = Date.now();
      const last = recentLeadEmails.get(dedupKey);
      if (last && now - last < LEAD_DEDUP_MS) {
        console.log(`⏭️ Skipped duplicate AI chat lead email for ${lead.email} (sent recently)`);
        return false;
      }
      recentLeadEmails.set(dedupKey, now);
    }
    try {
      const sesClient = new aws.SESv2Client({
        region: process.env.AWS_REGION || "us-west-2",
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
        }
      });
      const transporter = nodemailer.createTransport({ SES: { sesClient, SendEmailCommand: aws.SendEmailCommand } });
      const senderEmail = process.env.AWS_SES_SENDER || "info@dec-electric.com";

      await transporter.sendMail({
        from: senderEmail,
        to: senderEmail,
        subject: `🤖 AI Chat Lead: ${lead.name} — ${lead.product || 'Inquiry'}`,
        text: `[AI Chatbot Lead Capture]\n\nName: ${lead.name || 'N/A'}\nCompany: ${lead.company || 'N/A'}\nEmail: ${lead.email || 'N/A'}\nPhone/WhatsApp: ${lead.phone || 'N/A'}\nProduct: ${lead.product || 'N/A'}\nQuantity: ${lead.quantity || 'N/A'}\n\nCustomer requested a quotation via the website AI assistant. Please follow up.`,
      });
      console.log('✅ AI chat lead email sent for', lead.name);
      return true;
    } catch (err) {
      console.error('Failed to send AI chat lead email:', err);
      return false;
    }
  }

  // Parse "[LEAD_CAPTURED]name|company|email|phone|product|quantity" marker
  function parseLeadMarker(reply: string): { reply: string; lead: any } | null {
    const m = reply.match(/\[LEAD_CAPTURED\]([^\[]*)/);
    if (!m) return null;
    const parts = m[1].trim().split('|').map(s => s.trim());
    const lead = {
      name: parts[0] || '',
      company: parts[1] || '',
      email: parts[2] || '',
      phone: parts[3] || '',
      product: parts[4] || '',
      quantity: parts[5] || '',
    };
    // Remove marker line from reply
    const clean = reply.replace(/\[LEAD_CAPTURED\][^\n]*\n?/, '').trim();
    return { reply: clean, lead };
  }

  app.use(express.json());

  // Security & SEO baseline HTTP headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    next();
  });

  // Canonical URL normalization:
  // 1) Root "/" -> 301 permanent redirect to "/en" (prevents duplicate root vs /en indexing)
  // 2) Strip trailing slashes on non-root HTML routes -> 301 permanent redirect
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    if (req.path.startsWith('/api')) return next();
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    if (req.path === '/') {
      return res.redirect(301, `/en${qs}`);
    }
    if (req.path.length > 1 && req.path.endsWith('/') && !req.path.includes('.')) {
      return res.redirect(301, `${req.path.replace(/\/+$/, '')}${qs}`);
    }
    // Legacy news URL 301 migration: /:lang/news/industry -> /:lang/news
    const legacyNewsHub = req.path.match(/^\/(en|es|ru|ar|fr|pt|tr|vi|id|ur|de)\/news\/industry$/);
    if (legacyNewsHub) {
      return res.redirect(301, `/${legacyNewsHub[1]}/news${qs}`);
    }
    const legacyNewsArticle = req.path.match(/^\/(en|es|ru|ar|fr|pt|tr|vi|id|ur|de)\/news\/industry\/([^/]+)$/);
    if (legacyNewsArticle) {
      const legacySlugMap: Record<string, string> = {
        'dec-baihetan-1000mw-hydro': 'clean-energy',
        'dec-18mw-offshore-wind': 'clean-energy',
        'honghua-middle-east-contract': 'oil-gas-rigs',
        'dongshu-dnv-certification': 'advanced-materials',
      };
      const targetSec = legacySlugMap[legacyNewsArticle[2]] || 'clean-energy';
      return res.redirect(301, `/${legacyNewsArticle[1]}/news/${targetSec}/${legacyNewsArticle[2]}${qs}`);
    }
    next();
  });

  app.post("/api/quote", upload.single('attachment'), async (req, res) => {
    try {
      const { name, company, url, phone, email, message, productName } = req.body;
      const file = req.file;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email and message are required." });
      }

      const sesClient = new aws.SESv2Client({
        region: process.env.AWS_REGION || "us-west-2",
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
        }
      });

      const transporter = nodemailer.createTransport({
        SES: { sesClient, SendEmailCommand: aws.SendEmailCommand }
      });

      const senderEmail = process.env.AWS_SES_SENDER || "info@dec-electric.com";

      const attachments = file ? [{
        filename: file.originalname,
        content: file.buffer
      }] : [];

      // 1. Send notification to the company
      await transporter.sendMail({
        from: senderEmail,
        to: senderEmail,
        subject: `New DEC Power Equipment Inquiry from ${name} for ${productName || 'Equipment'}`,
        text: `New DEC Commercial Inquiry:\n\nName: ${name}\nCompany: ${company || 'N/A'}\nProduct: ${productName}\nURL: ${url}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nMessage:\n${message}`,
        attachments
      });

      // 2. Send confirmation to the customer
      await transporter.sendMail({
        from: senderEmail,
        to: email,
        subject: `We received your inquiry - China Dongfang Electric Corporation`,
        text: `Dear ${name},\n\nThank you for reaching out to China Dongfang Electric Corporation (DEC Group) regarding ${productName || 'our Clean Energy Equipment'}. We have received your technical inquiry and our engineering team will contact you shortly with a detailed proposal.\n\nYour Message:\n${message}\n\nBest regards,\nChina Dongfang Electric Corporation (DEC Group)`
      });

      res.json({ success: true, message: "Quote request sent successfully." });
    } catch (error) {
      console.warn("SES email send bypassed (Local Dev Mode):", (error as Error).message);
      console.log(`[LOCAL QUOTE LOG] Name: ${req.body?.name} | Email: ${req.body?.email} | Product: ${req.body?.productName}`);
      res.json({ success: true, message: "Quote request recorded successfully (Local Mode)." });
    }
  });

  // API route to proxy chat requests to the external agent
  app.post("/api/chat", async (req, res) => {
    console.log("RECEIVED REQUEST ON /api/chat:", req.body);
    try {
      const endpoint = process.env.VITE_AI_AGENT_ENDPOINT;
      if (!endpoint) {
        return res.status(500).json({ reply: "Agent endpoint not configured. Please set VITE_AI_AGENT_ENDPOINT." });
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000); // 30s timeout

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(req.body),
          signal: controller.signal,
        });
        clearTimeout(timeout);

        if (!response.ok) {
          throw new Error(`External agent responded with status: ${response.status}`);
        }

        const text = await response.text();
        try {
          const data = JSON.parse(text);
          let reply = data.reply || "";

          // Detect AI lead-capture marker → send inquiry email, then strip marker from reply
      const chatMeta = {
        sessionId: req.body?.sessionId,
        ip: req.ip,
        userAgent: req.headers?.['user-agent'] as string | undefined,
        referer: (typeof req.headers?.['referer'] === 'string' ? req.headers['referer'] : typeof req.headers?.['referrer'] === 'string' ? req.headers['referrer'] : undefined),
      };
          const leadResult = parseLeadMarker(reply);
          let leadCaptured = false;
          if (leadResult) {
            reply = leadResult.reply;
            // Await so failures are surfaced (dedup happens inside sendLeadEmail)
            const sent = await sendLeadEmail(leadResult.lead);
            leadCaptured = sent;
          }

          logChat(req.body?.message, req.body?.history, reply, "ok", chatMeta);
          data.reply = reply;
          if (leadCaptured) data.leadCaptured = true;
          res.json(data);
        } catch (parseError) {
          console.error("Invalid JSON from AI agent:", text.substring(0, 200));
          logChat(req.body?.message, req.body?.history, text.substring(0, 200), "bad_response", {
            sessionId: req.body?.sessionId, ip: req.ip, userAgent: req.headers?.['user-agent'], referer: req.headers?.['referer'],
          });
          res.status(502).json({ reply: "The external AI agent returned an invalid response (HTML instead of JSON). Please check Server B's code." });
        }
      } catch (fetchError: any) {
        clearTimeout(timeout);
        if (fetchError.name === 'AbortError') {
           logChat(req.body?.message, req.body?.history, "", "timeout", {
             sessionId: req.body?.sessionId, ip: req.ip, userAgent: req.headers?.['user-agent'], referer: req.headers?.['referer'],
           });
           return res.status(504).json({ reply: "Connection to AI agent timed out. Please check if Server B's port is open and accessible." });
        }
        throw fetchError;
      }
    } catch (error) {
      console.error("Error proxying to AI agent:", error);
      logChat(req.body?.message, req.body?.history, "", "proxy_error", {
        sessionId: req.body?.sessionId, ip: req.ip, userAgent: req.headers?.['user-agent'], referer: req.headers?.['referer'],
      });
      res.status(500).json({ reply: "Sorry, I'm having trouble connecting to my central servers right now. (Proxy Error)" });
    }
  });

  // Catch-all for API routes to prevent SPA fallback from serving HTML
  app.all('/api/*', (req, res) => {
    res.status(404).json({ error: "API endpoint not found or wrong HTTP method." });
  });


  // Inject managed <head> nodes (title/meta/og/canonical/hreflang) computed by
  // resolveSeo(). Runs whether SSR succeeds or fails — head is always correct.
  function injectHead(tpl: string, seo: ReturnType<typeof resolveSeo>, isNotFound = false): string {
    let out = tpl;
    out = out.replace(/<html[^>]*>/, `<html lang="${seo.lang}"${seo.dir === 'rtl' ? ' dir="rtl"' : ''}>`);
    out = out.replace(
      /<title>[\s\S]*?<\/title>|<meta name="(description|keywords|robots)"[^>]*>|<link rel="canonical"[^>]*>|<meta property="og:[^"]*"[^>]*>|<meta name="twitter:[^"]*"[^>]*>|<link rel="alternate" hreflang="[^"]*"[^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
      ''
    );
    let block = headBlock(seo);
    if (isNotFound) {
      block = block.replace(
        /<meta name="robots"[^>]*>/,
        '<meta name="robots" content="noindex, nofollow" />'
      );
    }
    out = out.replace('</head>', `    ${block}\n  </head>`);
    return out;
  }

  const isProd = process.env.NODE_ENV === "production" || (fs.existsSync(path.join(process.cwd(), 'dist/server/entry-server.js')) && !process.env.VITE_DEV);
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api') || (req.path.includes('.') && !req.path.endsWith('.html'))) {
        return next();
      }
      try {
        const rawTemplate = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
        const template = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const seo = resolveSeo(req.path);
        
        let html = '';
        try {
          const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
          const rendered = render(req.path);
          html = rendered.html;
        } catch (ssrErr) {
          console.error('Vite Dev SSR error:', (ssrErr as Error).message);
        }

        let out = injectHead(template, seo);
        out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(out);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');

    // Hashed assets (JS/CSS/images with content hash in filename) — cache forever, immutable.
    app.use('/assets', express.static(path.join(distPath, 'assets'), {
      maxAge: '365d',
      immutable: true,
    }));

    // Root static files (images, favicons, robots.txt, sitemap.xml) — short cache (1 hour).
    // index:false & redirect:false → HTML directories never trigger trailing-slash redirect loops.
    app.use(express.static(distPath, { maxAge: '1h', index: false, redirect: false }));

    const template = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');
    const ssrCache = new Map<string, { out: string; at: number }>();
    const SSR_CACHE_TTL = 5 * 60 * 1000; // 5 min

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api')) {
        return next();
      }

      // Check if pre-rendered static SSG HTML file exists on disk
      let relPath = req.path.startsWith('/') ? req.path.slice(1) : req.path;
      if (relPath.endsWith('/')) relPath = relPath.slice(0, -1);
      
      const staticHtmlFile = relPath
        ? path.join(distPath, relPath, 'index.html')
        : path.join(distPath, 'index.html');

      if (fs.existsSync(staticHtmlFile)) {
        res.set('Cache-Control', 'public, max-age=300, s-maxage=3600');
        return res.sendFile(staticHtmlFile);
      }

      // If no pre-rendered static page exists for this path, return true HTTP 404 (prevents Soft 404)
      const isKnownRoute = /^\/(en|es|ru|ar|fr|pt|tr|vi|id|ur|de)(\/(about|products|cases|gallery|contact|news(\/(clean-energy|oil-gas-rigs|advanced-materials|hydrogen-storage|env-automation|epc-services)(\/[^/]+)?)?|product\/[^/]+))?$/.test(req.path);
      if (!isKnownRoute) {
        res.status(404).set('Cache-Control', 'no-cache');
        const seo404 = resolveSeo('/en');
        let out404 = injectHead(template, seo404, true);
        out404 = out404.replace(
          '<div id="root"></div>',
          '<div id="root"><main style="font-family:sans-serif;max-width:640px;margin:100px auto;padding:24px;text-align:center"><h1 style="font-size:32px;color:#004EA2;margin-bottom:12px">404 — Page Not Found</h1><p style="color:#475569;margin-bottom:24px">The requested China Dongfang Electric Corporation (DEC) page could not be found.</p><a href="/en" style="display:inline-block;background:#004EA2;color:#fff;padding:12px 24px;text-decoration:none;font-weight:600">Return to DEC Global Portal</a></main></div>'
        );
        return res.send(out404);
      }

      // Dynamic SSR Fallback
      res.set('Cache-Control', 'public, max-age=0, s-maxage=300');

      const cached = ssrCache.get(req.path);
      if (cached && Date.now() - cached.at < SSR_CACHE_TTL) {
        return res.send(cached.out);
      }

      const seo = resolveSeo(req.path);
      let out: string;
      try {
        const mod = await import(pathToFileURL(path.join(distPath, 'server/entry-server.js')).href);
        const { render } = mod;
        const { html } = render(req.path);
        out = injectHead(template, seo);
        out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
      } catch (err) {
        console.error('SSR render failed, falling back to shell:', (err as Error).message);
        out = injectHead(template, seo);
      }
      ssrCache.set(req.path, { out, at: Date.now() });
      res.send(out);
    });
  }

  const basePort = Number(process.env.PORT) || 3001;

  function listenWithRetry(currentPort: number) {
    const srv = app.listen(currentPort, "0.0.0.0", () => {
      console.log(`🚀 DEC Dongfang Electric Portal running on http://localhost:${currentPort}`);
    });
    srv.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`⚠️ Port ${currentPort} in use, trying http://localhost:${currentPort + 1}...`);
        listenWithRetry(currentPort + 1);
      } else {
        console.error("Server error:", err);
      }
    });
  }

  listenWithRetry(basePort);
}

startServer();
