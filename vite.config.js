import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The website runs on :5173, the Telegram server on :5000.
// "/api" calls are forwarded to the server automatically.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
});
