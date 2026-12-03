import express from 'express';
import path from 'node:path';

const app = express();
const dist = path.resolve('dist');

// Hashed files: the name changes when the content changes, so cache for a year.
app.use('/assets', express.static(path.join(dist, 'assets'), {
  immutable: true,
  maxAge: '1y',
}));

// Everything else: index.html must always be revalidated.
app.use(express.static(dist, {
  setHeaders: (res, file) => {
    if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
  },
}));

// SPA fallback (Express 5 syntax)
app.get('/{*splat}', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(4000, () => console.log('http://localhost:4000'));
