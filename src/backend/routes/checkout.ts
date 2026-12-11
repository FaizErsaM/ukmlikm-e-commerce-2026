import { Router, Request, Response } from 'express';
import { getProductById, createOrder } from '../database';

const router = Router();

// POST /api/checkout - Process order submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { items, customerName, customerPhone, deliveryAddress, discountCode } = req.body;

    if (!items || !Array.isArray(items) || !items.length || !customerName || !customerPhone || !deliveryAddress) {
      return res.status(400).json({ message: 'Informasi pemesanan tidak lengkap.' });
    }

    let subtotal = 0;
    const processedItems: { product: any; quantity: number }[] = [];

    for (const item of items as { productId: number; quantity: number }[]) {
      const product = await getProductById(item.productId);
      if (!product) continue;
      subtotal += product.price * item.quantity;
      processedItems.push({ product, quantity: item.quantity });
    }

    if (!processedItems.length) {
      return res.status(400).json({ message: 'Beberapa produk tidak ditemukan.' });
    }

    // Calculate discount
    let discountPercent = 0;
    if (discountCode === 'UKMLIKM20' || discountCode === 'UKMLIKM') {
      discountPercent = 20;
    }
    const discount = (subtotal * discountPercent) / 100;
    const shippingFee = discountCode === 'UKMLIKM' || subtotal > 200000 ? 0 : 15000;
    const finalPrice = subtotal - discount + shippingFee;

    const orderId = 'UKM-' + Math.floor(100000 + Math.random() * 900000);

    // Simpan satu baris order ke MySQL per item produk yang dibeli
    for (const { product, quantity } of processedItems) {
      await createOrder({
        productId: product.id,
        customerName,
        customerPhone,
        customerAddress: deliveryAddress,
        quantity,
        totalPrice: product.price * quantity
      });
    }

    const orderRecord = {
      id: orderId,
      items: processedItems,
      customerName,
      customerPhone,
      deliveryAddress,
      subtotalPrice: subtotal,
      discount,
      shippingFee,
      finalPrice,
      status: 'SUCCESS',
      createdAt: new Date().toISOString()
    };

    return res.json({
      status: 'ok',
      order: orderRecord
    });
  } catch (error: any) {
    console.error('[POST /api/checkout]', error.message);
    res.status(500).json({ message: 'Gagal memproses pesanan.' });
  }
});

export default router;
