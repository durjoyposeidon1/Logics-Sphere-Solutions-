import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'save-ceo-photo-api',
        configureServer(server) {
          server.middlewares.use('/api/save-ceo-photo', (req, res) => {
            if (req.method === 'POST') {
              let body = '';
              req.on('data', (chunk) => {
                body += chunk;
              });
              req.on('end', () => {
                try {
                  const { imageBase64 } = JSON.parse(body);
                  if (imageBase64) {
                    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
                    const buffer = Buffer.from(base64Data, 'base64');
                    const publicDir = path.resolve(__dirname, 'public/images');
                    if (!fs.existsSync(publicDir)) {
                      fs.mkdirSync(publicDir, { recursive: true });
                    }
                    fs.writeFileSync(path.join(publicDir, 'shantono_mitra_ceo.jpg'), buffer);
                    fs.writeFileSync(path.join(publicDir, 'shantono_mitra_exact.jpg'), buffer);
                    fs.writeFileSync(path.join(publicDir, 'ceo.png'), buffer);
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: true, message: 'Photo saved successfully' }));
                    return;
                  }
                } catch (err) {
                  console.error('Failed to parse or save CEO image:', err);
                }
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Failed to process image payload' }));
              });
            } else {
              res.statusCode = 404;
              res.end();
            }
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
