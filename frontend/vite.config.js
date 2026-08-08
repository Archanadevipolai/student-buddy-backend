import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Dev requests to /api are proxied to the existing Express backend, so
// VITE_API_URL can stay a relative /api and no CORS setup is needed.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://localhost:5000",
          changeOrigin: true,
        },
      },
    },
  };
});
