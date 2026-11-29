import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves from /<repo>/; Vercel and local dev serve from /.
  base: process.env.GITHUB_PAGES === 'true' ? '/salesforce-ba-academy/' : '/',
  plugins: [react(), tailwindcss()],
});
