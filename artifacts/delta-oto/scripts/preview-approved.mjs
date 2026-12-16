// Serve exactly the output used by Replit's production build, with the development API proxy.
import { preview } from 'vite';
import { fileURLToPath } from 'node:url';

const port = Number(process.env.PORT || '24695');
const server = await preview({
  configFile: false,
  root: fileURLToPath(new URL('../',import.meta.url)),
  publicDir: false,
  base: '/',
  build: { outDir: 'dist/public' },
  preview: {
    port, strictPort: true, host: '0.0.0.0',
    allowedHosts: ['.replit.dev', '.repl.co', '.replit.app', ...(process.env.REPLIT_DOMAINS || '').split(',').filter(Boolean)],
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
    proxy: { '/api': { target: 'http://localhost:' + (process.env.API_SERVER_PORT || 8080), changeOrigin: true } }
  }
});
server.printUrls();
