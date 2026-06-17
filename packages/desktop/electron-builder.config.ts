import { execFile } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

import type { Configuration } from "electron-builder"

const execFileAsync = promisify(execFile)
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const signScript = path.join(rootDir, "script", "sign-windows.ps1")

async function signWindows(configuration: { path: string }) {
  if (process.platform !== "win32") return
  if (process.env.GITHUB_ACTIONS !== "true") return

  await execFileAsync(
    "pwsh",
    ["-NoLogo", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", signScript, configuration.path],
    { cwd: rootDir },
  )
}

const channel = (() => {
  const raw = process.env.MIMOCODE_CHANNEL
  if (raw === "dev" || raw === "beta" || raw === "prod") return raw
  return "dev"
})()

const getBase = (): Configuration => ({
  artifactName: "mimocode-desktop-${os}-${arch}.${ext}",
  directories: {
    output: "dist",
    buildResources: "resources",
  },
  files: ["out/**/*"],
  extraResources: [
    {
      from: "resources/icons",
      to: "icons",
    },
  ],
  mac: {
    category: "public.app-category.developer-tools",
    icon: `resources/icons/icon.icns`,
    hardenedRuntime: true,
    gatekeeperAssess: false,
    entitlements: "resources/entitlements.plist",
    entitlementsInherit: "resources/entitlements.plist",
    notarize: true,
    target: ["dmg", "zip"],
  },
  dmg: {
    sign: true,
  },
  protocols: {
    name: "MiMoCode",
    schemes: ["mimocode"],
  },
  win: {
    icon: `resources/icons/icon.ico`,
    signtoolOptions: {
      sign: signWindows,
    },
    target: ["nsis"],
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    installerIcon: `resources/icons/icon.ico`,
    installerHeaderIcon: `resources/icons/icon.ico`,
     installerSidebar: `resources/icons/installerSidebar.bmp`,
    installerLanguages: ["zh_CN", "en_US"],
    language: "2052",
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: "MiMoCode",
    uninstallDisplayName: "MiMoCode",
    deleteAppDataOnUninstall: false,
  },
  linux: {
    icon: `resources/icons`,
    category: "Development",
    target: ["AppImage", "deb", "rpm"],
  },
})

function getConfig() {
  const base = getBase()

  switch (channel) {
    case "dev": {
      return {
        ...base,
        appId: "com.mimocode.desktop",
        productName: "MiMoCode",
        rpm: { packageName: "mimocode" },
      }
    }
    case "beta": {
      return {
        ...base,
        appId: "com.mimocode.desktop.beta",
        productName: "MiMoCode Beta",
        protocols: { name: "MiMoCode Beta", schemes: ["mimocode"] },
        publish: { provider: "github", owner: "yourname", repo: "mimocode-desktop-beta", channel: "latest" },
        rpm: { packageName: "mimocode-beta" },
      }
    }
    case "prod": {
      return {
        ...base,
        appId: "com.mimocode.desktop",
        productName: "MiMoCode",
        protocols: { name: "MiMoCode", schemes: ["mimocode"] },
        publish: { provider: "github", owner: "yourname", repo: "mimocode-desktop", channel: "latest" },
        rpm: { packageName: "mimocode" },
      }
    }
  }
}

export default getConfig()
