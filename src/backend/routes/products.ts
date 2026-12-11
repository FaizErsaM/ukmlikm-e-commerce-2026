import { Router, Request, Response } from 'express';
import { getAllProducts, getProductById } from '../database';

const router = Router();

// GET /api/products - Retrieve published product list with optional category filter
router.get('/', async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const products = await getAllProducts(false); // hanya yang is_published = true
    if (category && category !== 'all') {
      return res.json(products.filter(p => p.category === category));
    }
    res.json(products);
  } catch (error: any) {
    console.error('[GET /api/products]', error.message);
    res.status(500).json({ message: 'Gagal mengambil daftar produk.' });
  }
});

// GET /api/products/:id - Retrieve single product detail
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const product = await getProductById(id);
    if (!product) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }
    res.json(product);
  } catch (error: any) {
    console.error('[GET /api/products/:id]', error.message);
    res.status(500).json({ message: 'Gagal mengambil detail produk.' });
  }
});

export default router;
