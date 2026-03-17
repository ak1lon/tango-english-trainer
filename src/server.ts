import express from 'express';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Hello from TypeScript Express API' });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
