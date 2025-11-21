import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['mixed-decls'],
      },
    },
  },
  server: {
    host: 'cinq-degres.local',
    hmr: {
      port: 5174,
      host: 'cinq-degres.local',
      protocol: 'ws',
    },
  },
});
