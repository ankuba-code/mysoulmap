import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  return {
    define: {
      __BOOKING_AFFILIATE_ID__: JSON.stringify(env.BOOKING_AFFILIATE_ID || ""),
    },
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api": {
          target: process.env.API_PROXY || "http://127.0.0.1:8000",
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
        "/go": {
          target: process.env.API_PROXY || "http://127.0.0.1:8000",
        },
        "/tiles": {
          target: "https://tile.openstreetmap.org",
          changeOrigin: true,
          rewrite: (tilePath) => tilePath.replace(/^\/tiles/, ""),
          headers: {
            "User-Agent": "Soulmap/1.0 (+https://app.mithertz.online; intouch@mithertz.online)",
            Referer: "https://app.mithertz.online/",
          },
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => {
              proxyReq.removeHeader("cookie");
              proxyReq.removeHeader("x-forwarded-for");
            });
          },
        },
      },
    },
    test: {
      environment: "jsdom",
      setupFiles: "./src/setupTests.js",
    },
  };
});
