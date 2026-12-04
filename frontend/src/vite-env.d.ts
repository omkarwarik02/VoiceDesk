/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BANNER_MESSAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
