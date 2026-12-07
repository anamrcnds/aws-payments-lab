import express from 'express';

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });
  app.post('/payments', (_req, res) => {
    res.status(501).json({ error: 'not implemented' });
  });
  return app;
}