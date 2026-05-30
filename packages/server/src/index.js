import app from './app.js';

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.log(`Page Builder API running on http://localhost:${PORT}`);
});
