import { defineConfig } from "vite";

import basicSsl from "@vitejs/plugin-basic-ssl";
import react from "@vitejs/plugin-react";
import generateTonConfigPlugin from "./plugins/generate-ton-config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    basicSsl({
      name: "test",
      domains: ["*.custom.com"],
      certDir: "/Users/.../.devServer/cert",
    }),
    generateTonConfigPlugin(),
  ],
  build: {
    assetsInlineLimit: 5120,
  },
});
