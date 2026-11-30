/// <reference types="vite/client" />

// Mendefinisikan tipe untuk environment variables agar dicek TypeScript
interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_VERSION?: string;
  readonly VITE_APP_AUTHOR?: string;
  readonly VITE_STORAGE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
