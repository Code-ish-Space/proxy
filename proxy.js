import { createProxyMiddleware } from "http-proxy-middleware";
import express from "express";
const app = express();

import { siteConfig } from "./config.js";

app.use(
  "/pxy",
  createProxyMiddleware({
    target: siteConfig.backend,
    changeOrigin: true,
    ws: true,
    pathRewrite: {
      "^/pxy": "/", // Remove /api prefix when forwarding to backend
    },
  }),
);

app.use(
  "/",
  createProxyMiddleware({
    target: siteConfig.frontend,
    changeOrigin: true,
    ws: true,
  }),
);

app.listen(siteConfig.port);
console.log(
  "Proxy server running on port " + siteConfig.port,
  "and frontend-: ",
  siteConfig.frontend,
  "and backend-: ",
  siteConfig.backend,
);
