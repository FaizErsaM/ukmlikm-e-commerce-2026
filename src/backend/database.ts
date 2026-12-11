import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { db } from './mysql';
import { BackendOrder, BackendProduct } from './types';

type ProductRow = RowDataPacket & Record<string, any>;
type OrderRow = RowDataPacket & Record<string, any>;

function rowToProduct(row: ProductRow): BackendProduct {
  return {
    id: Number(row.id),
    name: row.name,
    category: row.category,
    emoji: row.emoji ?? '📦',
    imageUrl: row.image_url ?? undefined,
    price: Number(row.price),
    originalPrice: row.original_price == null ? null : Number(row.original_price),
    rating: Number(row.rating ?? 4.8),
    reviewsCount: Number(row.reviews_count ?? 0),
    badge: row.badge ?? undefined,
    sellerName: row.seller_name,
    location: row.location,
    description: row.description ?? '',
    isPublished: Boolean(row.is_published),
    ...(row.status ? { status: row.status } : {}),
    ...(row.contact_phone ? { contactPhone: row.contact_phone } : {}),
    ...(row.submission_date ? { submissionDate: row.submission_date } : {})
  } as BackendProduct;
}

function productToRow(product: Partial<BackendProduct>) {
  const row: Record<string, any> = {};
  if (product.name !== undefined) row.name = product.name;
  if (product.category !== undefined) row.category = product.category;
  if (product.price !== undefined) row.price = product.price;
  if (product.originalPrice !== undefined) row.original_price = product.originalPrice;
  if (product.sellerName !== undefined) row.seller_name = product.sellerName;
  if (product.contactPhone !== undefined) row.contact_phone = product.contactPhone;
  if (product.location !== undefined) row.location = product.location;
  if (product.description !== undefined) row.description = product.description;
  if (product.imageUrl !== undefined) row.image_url = product.imageUrl;
  if (product.emoji !== undefined) row.emoji = product.emoji;
  if (product.rating !== undefined) row.rating = product.rating;
  if (product.reviewsCount !== undefined) row.reviews_count = product.reviewsCount;
  if (product.badge !== undefined) row.badge = product.badge || null;
  if (product.isPublished !== undefined) row.is_published = product.isPublished ? 1 : 0;
  if (product.status !== undefined) row.status = product.status;
  return row;
}

export async function getAllProducts(includeUnpublished = false): Promise<BackendProduct[]> {
  const [rows] = await db.query<ProductRow[]>(
    `SELECT * FROM products ${includeUnpublished ? '' : 'WHERE is_published = 1'} ORDER BY created_at DESC`
  );
  return rows.map(rowToProduct);
}

export async function getProductById(id: number): Promise<BackendProduct | null> {
  const [rows] = await db.execute<ProductRow[]>('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);
  return rows[0] ? rowToProduct(rows[0]) : null;
}

export async function createProduct(product: Partial<BackendProduct>): Promise<BackendProduct> {
  const row = productToRow(product);
  const columns = Object.keys(row);
  if (!columns.length) throw new Error('Data produk kosong.');
  const placeholders = columns.map(() => '?').join(', ');
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO products (${columns.map(column => `\`${column}\``).join(', ')}) VALUES (${placeholders})`,
    Object.values(row)
  );
  const created = await getProductById(result.insertId);
  if (!created) throw new Error('Produk berhasil dibuat tetapi tidak dapat dibaca kembali.');
  return created;
}

export async function updateProduct(id: number, product: Partial<BackendProduct>): Promise<BackendProduct> {
  const row = productToRow(product);
  const columns = Object.keys(row);
  if (columns.length) {
    const assignments = columns.map(column => `\`${column}\` = ?`).join(', ');
    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE products SET ${assignments} WHERE id = ?`,
      [...Object.values(row), id]
    );
    if (result.affectedRows === 0) throw new Error(`Produk #${id} tidak ditemukan.`);
  }
  const updated = await getProductById(id);
  if (!updated) throw new Error(`Produk #${id} tidak ditemukan.`);
  return updated;
}

export async function deleteProduct(id: number): Promise<void> {
  await db.execute('DELETE FROM products WHERE id = ?', [id]);
}

function rowToOrder(row: OrderRow): BackendOrder {
  const status = row.status === 'confirmed' || row.status === 'shipped' || row.status === 'done' || row.status === 'SUCCESS'
    ? 'SUCCESS'
    : 'PENDING';
  return {
    id: String(row.id),
    items: row.product_id ? [{ product: { id: Number(row.product_id), name: row.product_name } as BackendProduct, quantity: Number(row.quantity) }] : [],
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    deliveryAddress: row.customer_address ?? '',
    subtotalPrice: Number(row.subtotal_price ?? row.total_price ?? 0),
    discount: Number(row.discount ?? 0),
    shippingFee: Number(row.shipping_fee ?? 0),
    finalPrice: Number(row.total_price ?? 0),
    status,
    createdAt: row.created_at
  };
}

export async function getAllOrders(): Promise<BackendOrder[]> {
  const [rows] = await db.query<OrderRow[]>('SELECT o.*, p.name AS product_name FROM orders o LEFT JOIN products p ON p.id = o.product_id ORDER BY o.created_at DESC');
  return rows.map(rowToOrder);
}

export async function createOrder(order: {
  productId?: number;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  quantity: number;
  totalPrice: number;
}): Promise<BackendOrder> {
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO orders (product_id, customer_name, customer_phone, customer_address, quantity, total_price, status)
     VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
    [order.productId ?? null, order.customerName, order.customerPhone, order.customerAddress ?? '', order.quantity, order.totalPrice]
  );
  const [rows] = await db.execute<OrderRow[]>(
    'SELECT o.*, p.name AS product_name FROM orders o LEFT JOIN products p ON p.id = o.product_id WHERE o.id = ?',
    [result.insertId]
  );
  return rowToOrder(rows[0]);
}
