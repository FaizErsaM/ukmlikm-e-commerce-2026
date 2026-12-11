import 'dotenv/config';
import { DATABASE_NAME, db, initializeDatabase } from './src/backend/mysql';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { createBackendApp } from './src/backend/app';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await initializeDatabase();
    await db.query('SELECT 1');

    console.log('MySQL Connected Successfully!');
    console.log(`Database: ${DATABASE_NAME}`);
  } catch (error) {
    console.error('MySQL Connection Failed:', error);
    process.exit(1);
  }

  const app = createBackendApp();
  app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

  // Vite middleware setup for frontend development & production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server UKMLIKM berjalan di http://localhost:${PORT}`);
  });
}

startServer();
