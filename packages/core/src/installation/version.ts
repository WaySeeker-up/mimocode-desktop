declare global {
  const mimocode_VERSION: string
  const mimocode_CHANNEL: string
}

export const InstallationVersion = typeof mimocode_VERSION === "string" ? mimocode_VERSION : "local"
export const InstallationChannel = typeof mimocode_CHANNEL === "string" ? mimocode_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"

