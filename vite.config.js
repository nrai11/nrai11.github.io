import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const pagesBasePath = process.env.VITE_BASE_PATH?.replace(/^\/+|\/+$/g, '');
const base = pagesBasePath ? `/${pagesBasePath}/` : '/';

export default defineConfig({
  base,
  plugins: [react()],
  test: {
    environment: 'jsdom'
  }
});
