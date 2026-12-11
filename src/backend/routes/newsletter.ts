import { Router, Request, Response } from 'express';

const router = Router();

// POST /api/newsletter - Subscribe newsletter & get promo code
router.post('/', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ message: 'Harap masukkan alamat email yang valid.' });
  }
  return res.json({
    status: 'ok',
    message: 'Terima kasih telah mendaftar! Kode diskon Anda: UKMLIKM20',
    discountCode: 'UKMLIKM20',
    discountAmount: 20
  });
});

export default router;
