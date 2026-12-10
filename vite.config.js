import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localTtsDevPlugin() {
  return {
    name: 'local-tts-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const text = (url.searchParams.get('text') || '').trim().slice(0, 200);
          const slow = url.searchParams.get('slow') === '1';
          const rawLang = url.searchParams.get('lang') || 'en';
          const tl = rawLang.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
          if (!text) {
            res.statusCode = 400;
            res.end('Missing text');
            return;
          }
          const speed = slow ? '0.24' : '1';
          const upstream = await fetch(
            `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${tl}&ttsspeed=${speed}&q=${encodeURIComponent(
              text
            )}`,
            {
              headers: {
                'User-Agent':
                  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                Referer: 'https://translate.google.com/'
              }
            }
          );
          if (!upstream.ok) {
            res.statusCode = 502;
            res.end('TTS unavailable');
            return;
          }
          const buf = Buffer.from(await upstream.arrayBuffer());
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.end(buf);
        } catch {
          res.statusCode = 500;
          res.end('TTS proxy error');
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localTtsDevPlugin()]
});
