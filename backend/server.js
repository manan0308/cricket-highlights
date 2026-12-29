const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const { rateLimit } = require('express-rate-limit');
const path = require('node:path');
const reels = require('../frontend/src/reels.json');

const app = express();
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      frameSrc: ['https://www.instagram.com'],
      upgradeInsecureRequests: null,
    },
  },
  crossOriginEmbedderPolicy: false,
}));
app.use(compression());
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

// Keep the original JSON endpoints available for clients of the Node server.
// The browser app uses the same catalogue directly and also works on static hosts.
app.get('/api/video', (req, res) => {
  const { videoId } = req.query;
  const video = videoId === undefined
    ? reels[Math.floor(Math.random() * reels.length)]
    : reels.find(reel => String(reel.id) === videoId);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  const { id, shortcode } = video;
  const url = `https://www.instagram.com/reel/${shortcode}/`;
  const html = `<iframe src="${url}embed/" title="Instagram reel" width="100%" height="100%" allowfullscreen></iframe>`;
  res.json({ id, url, platform: 'instagram', embedData: { shortcode, html } });
});

app.get('/api/video-count', (req, res) => res.json({ count: reels.length }));
app.get('/health', (req, res) => res.json({ status: 'OK' }));
app.use(express.static(path.join(__dirname, '../frontend/build')));

if (require.main === module) {
  const port = Number(process.env.PORT || 5002);
  const host = process.env.HOST || '127.0.0.1';
  app.listen(port, host, () => console.log(`Champions listening on http://${host}:${port}`));
}

module.exports = app;
