import { defineConfig, loadEnv } from "vite"

import react from "@vitejs/plugin-react"

import tailwindcss from "@tailwindcss/vite"

import path from "node:path"

const envDir = path.resolve(__dirname, "..")

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, "")

  const port = Number(env.PORT) || 5173

  const host = env.HOST || "localhost"

  return {
    envDir,

    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    server: {
      host,

      port,

      strictPort: true,
    },

    preview: {
      host,

      port,
    },
  }
})
