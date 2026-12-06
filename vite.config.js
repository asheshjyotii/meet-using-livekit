import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Keep the browser request on the frontend origin during local development.
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
});
