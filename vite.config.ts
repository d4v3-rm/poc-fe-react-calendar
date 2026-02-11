import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const repositoryName = 'poc-fe-react-calendar';
const githubPagesBase = `/${repositoryName}/`;

const getManualChunk = (id: string): string | undefined => {
  if (!id.includes('node_modules')) {
    return undefined;
  }

  if (
    id.includes('/react') ||
    id.includes('/react-dom') ||
    id.includes('/scheduler') ||
    id.includes('/use-sync-external-store')
  ) {
    return 'vendor-react';
  }

  if (
    id.includes('/@reduxjs/toolkit') ||
    id.includes('/react-redux') ||
    id.includes('/redux') ||
    id.includes('/immer') ||
    id.includes('/reselect')
  ) {
    return 'vendor-state';
  }

  if (
    id.includes('/dayjs') ||
    id.includes('/zod') ||
    id.includes('/react-hook-form') ||
    id.includes('/@hookform/resolvers')
  ) {
    return 'vendor-form-date';
  }

  if (id.includes('/i18next') || id.includes('/react-i18next')) {
    return 'vendor-i18n';
  }

  if (
    id.includes('/antd') ||
    id.includes('/@ant-design') ||
    id.includes('/rc-') ||
    id.includes('/@rc-component')
  ) {
    return 'vendor-antd';
  }

  return undefined;
};

export default defineConfig({
  base: githubPagesBase,
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: getManualChunk,
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
