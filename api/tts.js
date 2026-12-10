export default async function handler(req, res) {
  try {
    const rawText = typeof req.query?.text === 'string' ? req.query.text : '';
    const slow = req.query?.slow === '1' || req.query?.slow === 'true';
    const rawLang = typeof req.query?.lang === 'string' ? req.query.lang : 'en';
    const tl = rawLang.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
    const text = rawText.trim().slice(0, 200);

    if (!text) {
      res.status(400).json({ error: 'Missing text parameter' });
      return;
    }

    const speed = slow ? '0.24' : '1';
    const encoded = encodeURIComponent(text);
    const urls = [
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${tl}&ttsspeed=${speed}&q=${encoded}`,
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&ttsspeed=${speed}&q=${encoded}`
    ];

    let buffer = null;
    for (const ttsUrl of urls) {
      try {
        const upstream = await fetch(ttsUrl, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
            Referer: 'https://translate.google.com/'
          }
        });
        if (upstream.ok) {
          const ab = await upstream.arrayBuffer();
          if (ab.byteLength > 200) {
            buffer = Buffer.from(ab);
            break;
          }
        }
      } catch {
        // try next fallback endpoint
      }
    }

    if (!buffer) {
      res.status(502).json({ error: 'Upstream TTS unavailable' });
      return;
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', String(buffer.length));
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).send(buffer);
  } catch {
    res.status(500).json({ error: 'TTS proxy failed' });
  }
}
