import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { prerenderPublicRoutes } from './scripts/prerenderRoutes';

function staticRoutePrerenderPlugin(): Plugin {
  return {
    name: 'logicsphere-static-route-prerender',
    apply: 'build',
    async closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const count = await prerenderPublicRoutes(distDir);
      console.log(`[prerender] Generated ${count} static HTML routes in dist/ for instant 200 OK indexing.`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), staticRoutePrerenderPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || ''),
    },
    build: {
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/node_modules/firebase/') ||
              id.includes('/node_modules/@firebase/') ||
              id.includes('/node_modules/idb/') ||
              id.includes('/node_modules/re2js/')
            ) {
              return 'vendor-firebase';
            }
            if (
              id.includes('/node_modules/framer-motion/') ||
              id.includes('/node_modules/motion-dom/') ||
              id.includes('/node_modules/motion-utils/')
            ) {
              return 'vendor-motion';
            }
            if (id.includes('/node_modules/lucide-react/')) {
              return 'vendor-icons';
            }
            if (
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/scheduler/') ||
              id.includes('/node_modules/react-router')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    appType: 'spa' as const,
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      port: 3000,
      host: '0.0.0.0',
    },
  };
});
