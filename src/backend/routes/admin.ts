import { Router, Request, Response } from 'express';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { requireAdmin } from './auth';
import {
  getAllOrders,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../database';

const router = Router();

// Simpan file upload sementara di memori, lalu tulis ke public/uploads.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // maks 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('File yang diunggah harus berupa gambar (JPG, PNG, WebP).'));
    }
    cb(null, true);
  }
});

// ---------------------------------------------------------
// ORDERS
// ---------------------------------------------------------

// GET /api/admin/orders - Retrieve submitted orders
router.get('/orders', requireAdmin, async (req: Request, res: Response) => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (error: any) {
    console.error('[GET /api/admin/orders]', error.message);
    res.status(500).json({ message: 'Gagal mengambil data pesanan.' });
  }
});

// ---------------------------------------------------------
// PRODUCTS (CRUD) — sebelumnya TIDAK ADA sama sekali di backend
// ---------------------------------------------------------

// GET /api/admin/products - Semua produk termasuk draft/pending (untuk dashboard admin)
router.get('/products', requireAdmin, async (req: Request, res: Response) => {
  try {
    const products = await getAllProducts(true); // includeUnpublished = true
    res.json(products);
  } catch (error: any) {
    console.error('[GET /api/admin/products]', error.message);
    res.status(500).json({ message: 'Gagal mengambil daftar produk admin.' });
  }
});

// POST /api/admin/products - Tambah produk baru
router.post('/products', requireAdmin, async (req: Request, res: Response) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (error: any) {
    console.error('[POST /api/admin/products]', error.message);
    res.status(500).json({ message: 'Gagal menambahkan produk baru.' });
  }
});

// PUT /api/admin/products/:id - Edit produk
router.put('/products/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const product = await updateProduct(id, req.body);
    res.json(product);
  } catch (error: any) {
    console.error('[PUT /api/admin/products/:id]', error.message);
    res.status(500).json({ message: 'Gagal memperbarui produk.' });
  }
});

// DELETE /api/admin/products/:id - Hapus produk
router.delete('/products/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    await deleteProduct(id);
    res.status(204).end();
  } catch (error: any) {
    console.error('[DELETE /api/admin/products/:id]', error.message);
    res.status(500).json({ message: 'Gagal menghapus produk.' });
  }
});

// ---------------------------------------------------------
// UPLOAD FOTO — sebelumnya foto disimpan base64 di localStorage browser.
// File gambar disimpan lokal dan URL-nya disimpan pada produk di MySQL.
// ---------------------------------------------------------

// POST /api/admin/upload-image - Upload satu file gambar, balikin { url }
router.post('/upload-image', requireAdmin, upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file gambar yang dikirim.' });
    }

    const extensionByType: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif'
    };
    const extension = extensionByType[req.file.mimetype];
    if (!extension) return res.status(400).json({ message: 'Format gambar harus JPG, PNG, WebP, atau GIF.' });

    const fileName = `${randomUUID()}${extension}`;
    const uploadDirectory = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(path.join(uploadDirectory, fileName), req.file.buffer);
    res.json({ url: `/uploads/${fileName}` });
  } catch (error: any) {
    console.error('[POST /api/admin/upload-image]', error.message);
    res.status(500).json({ message: `Gagal mengunggah foto: ${error.message}` });
  }
});

export default router;
