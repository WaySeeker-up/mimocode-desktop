import { defineConfig } from "electron-vite"
import appPlugin from "@mimocode/app/vite"
import * as fs from "node:fs/promises"

const channel = (() => {
  const raw = process.env.MIMOCODE_CHANNEL
  if (raw === "dev" || raw === "beta" || raw === "prod") return raw
  return "dev"
})()

const MIMOCODE_SERVER_DIST = "../core/dist/node"

const nodePtyPkg = `@lydell/node-pty-${process.platform}-${process.arch}`

export default defineConfig({
  main: {
    define: {
      "import.meta.env.MIMOCODE_CHANNEL": JSON.stringify(channel),
    },
    build: {
      rollupOptions: {
        input: { index: "src/main/index.ts" },
        external: ["mimocode-web-ui.gen.ts"],
      },
      externalizeDeps: { include: [nodePtyPkg] },
    },
    plugins: [
      {
        name: "mimocode:node-pty-narrower",
        enforce: "pre",
        resolveId(s) {
          if (s === "@lydell/node-pty") return nodePtyPkg
        },
      },
      {
        name: "mimocode:virtual-server-module",
        enforce: "pre",
        resolveId(id) {
          if (id === "virtual:mimocode-server") return this.resolve(`${MIMOCODE_SERVER_DIST}/node.js`)
        },
      },
      {
        name: "mimocode:copy-server-assets",
        async writeBundle() {
          for (const l of await fs.readdir(MIMOCODE_SERVER_DIST)) {
            if (!l.endsWith(".wasm")) continue
            await fs.writeFile(`./out/main/chunks/${l}`, await fs.readFile(`${MIMOCODE_SERVER_DIST}/${l}`))
          }
        },
      },
    ],
  },
  preload: {
    build: {
      rollupOptions: {
        input: { index: "src/preload/index.ts" },
        output: {
          format: "cjs",
          entryFileNames: "[name].js",
        },
      },
    },
  },
  renderer: {
    plugins: [appPlugin],
    publicDir: "../../../app/public",
    root: "src/renderer",
    define: {
      "import.meta.env.VITE_MIMOCODE_CHANNEL": JSON.stringify(channel),
    },
    // 关闭性能监控 overlay
    css: {
      devSourcemap: false,
    },
    build: {
      rollupOptions: {
        input: {
          main: "src/renderer/index.html",
          loading: "src/renderer/loading.html",
        },
      },
    },
    server: {
      // 禁用 HMR WebSocket，使用轮询模式，避免梯子/网络问题
      hmr: {
        protocol: "ws",
        host: "localhost",
        port: 5173,
        // 增加超时时间
        timeout: 60000,
      },
      // 使用轮询模式检测文件变化
      watch: {
        usePolling: true,
        interval: 1000,
      },
      // 允许所有主机访问
      host: "localhost",
      strictPort: false,
    },
  },
})
