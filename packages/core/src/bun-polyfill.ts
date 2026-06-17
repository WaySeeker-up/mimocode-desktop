// Bun API polyfill for Node.js environment
// This file provides Node.js-compatible implementations of Bun-specific APIs

import fs from "fs/promises"
import { existsSync } from "fs"
import { Readable } from "stream"

// Polyfill for Bun global
if (typeof globalThis.Bun === "undefined") {
  (globalThis as any).Bun = {
    file: (path: string) => ({
      text: () => fs.readFile(path, "utf-8"),
      arrayBuffer: () => fs.readFile(path).then(buf => buf.buffer),
      exists: () => existsSync(path),
      size: async () => {
        const stat = await fs.stat(path)
        return stat.size
      },
    }),
    write: async (path: string, data: string | Buffer | ArrayBuffer) => {
      if (typeof data === "string") {
        await fs.writeFile(path, data, "utf-8")
      } else if (data instanceof ArrayBuffer) {
        await fs.writeFile(path, Buffer.from(data))
      } else {
        await fs.writeFile(path, data)
      }
    },
    stdin: {
      text: async () => {
        const chunks: Buffer[] = []
        for await (const chunk of process.stdin) {
          chunks.push(chunk)
        }
        return Buffer.concat(chunks).toString("utf-8")
      },
    },
    serve: (options: any) => {
      // Minimal serve polyfill
      console.warn("Bun.serve is not available in Node.js environment")
      return { stop: () => {} }
    },
    $: undefined, // Shell commands not supported in polyfill
  }
}
