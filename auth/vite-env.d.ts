/**
 * Vite Environment Types
 * 
 * Add this file to your project's src directory or root
 * if using Vite to enable TypeScript support for import.meta.env
 */

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  // Add other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

