interface ImportMetaEnv {
  readonly mimocode_CHANNEL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
declare module "virtual:mimocode-server" {
  export namespace Server {
    export const listen: typeof import("../../../mimocode/dist/types/src/node").Server.listen
    export type Listener = import("../../../mimocode/dist/types/src/node").Server.Listener
  }
  export namespace Config {
    export const get: typeof import("../../../mimocode/dist/types/src/node").Config.get
    export type Info = import("../../../mimocode/dist/types/src/node").Config.Info
  }
  export namespace Log {
    export const init: typeof import("../../../mimocode/dist/types/src/node").Log.init
  }
  export namespace Database {
    export const Path: typeof import("../../../mimocode/dist/types/src/node").Database.Path
    export const Client: typeof import("../../../mimocode/dist/types/src/node").Database.Client
  }
  export namespace JsonMigration {
    export type Progress = import("../../../mimocode/dist/types/src/node").JsonMigration.Progress
    export const run: typeof import("../../../mimocode/dist/types/src/node").JsonMigration.run
  }
  export const bootstrap: typeof import("../../../mimocode/dist/types/src/node").bootstrap
}

