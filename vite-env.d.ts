// vite-env.d.ts dosyasının içeriği

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_APP_TITLE: string;
  // Buraya diğer ortam değişkenlerinizi ekleyebilirsiniz
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
