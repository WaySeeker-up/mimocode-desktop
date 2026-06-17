import { $ } from "bun"

await $`bun ./scripts/copy-icons.ts ${process.env.MIMOCODE_CHANNEL ?? "dev"}`

await $`cd ../core && bun script/build-node.ts`
