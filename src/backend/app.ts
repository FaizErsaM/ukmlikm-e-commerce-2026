import express from 'express';
import productsRouter from './routes/products';
import checkoutRouter from './routes/checkout';
import newsletterRouter from './routes/newsletter';
import adminRouter from './routes/admin';
import authRouter from './routes/auth';

export function createBackendApp() {
  const app = express();

  // Global Middleware
  app.use(express.json({ limit: '2mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'UKMLIKM Backend Server',
      timestamp: new Date().toISOString()
    });
  });

  // REST API Routes
  app.use('/api/products', productsRouter);
  app.use('/api/checkout', checkoutRouter);
  app.use('/api/newsletter', newsletterRouter);
  app.use('/api/admin', authRouter);
  app.use('/api/admin', adminRouter);

  return app;
}
