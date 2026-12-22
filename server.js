import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const COLLECTION_FILE = path.join(__dirname, "collection.html");
const LIVE_SITE_ORIGIN = "https://www.merise.ae";

const app = express();
app.disable("x-powered-by");

app.get("/", (_req, res) => {
  res.redirect(302, "/collection");
});

app.get(["/collection", "/collection.html"], (_req, res, next) => {
  fs.readFile(COLLECTION_FILE, (err, data) => {
    if (err) {
      return next(err);
    }
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(data);
  });
});

app.use((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawPath = req.originalUrl || "/";
  const normalizedPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  let targetUrl = `${LIVE_SITE_ORIGIN}/collection`;

  try {
    const candidate = new URL(normalizedPath.replace(/^\/+/, "/"), LIVE_SITE_ORIGIN);
    if (candidate.origin === LIVE_SITE_ORIGIN) {
      targetUrl = candidate.toString();
    }
  } catch {
    targetUrl = `${LIVE_SITE_ORIGIN}/collection`;
  }

  res.redirect(302, targetUrl);
});

app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).type("text/plain").send("Internal Server Error");
});

app.listen(PORT, HOST, () => {
  console.log(`Serving MERISE Collection at http://${HOST}:${PORT}/collection`);
});
