import mysql from 'mysql2/promise';

const config = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  allowPublicKeyRetrieval: true,
  ssl:
    process.env.DB_SSL === 'true'
      ? { minVersion: 'TLSv1.2' as const, rejectUnauthorized: true }
      : undefined,
};

export const DATABASE_NAME = process.env.DB_NAME || 'ukmlikm_ecommerce';

export const db = mysql.createPool({
  ...config,
  database: DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
export async function initializeDatabase() {
  try {
    const connection = await mysql.createConnection(config);
    try {
      const safeDatabaseName = DATABASE_NAME.replace(/`/g, '``');
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${safeDatabaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    } finally {
      await connection.end();
    }
  } catch (err) {
    console.warn('Lewati pembuatan database (kemungkinan sudah ada):', (err as Error).message);
  }

  // dua blok db.query(CREATE TABLE ...) di bawahnya biarkan seperti semula

  await db.query(`
    CREATE TABLE IF NOT EXISTS products (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT '',
      emoji VARCHAR(32) NULL,
      image_url TEXT NULL,
      price DECIMAL(12,2) NOT NULL DEFAULT 0,
      original_price DECIMAL(12,2) NULL,
      rating DECIMAL(3,2) NOT NULL DEFAULT 4.80,
      reviews_count INT UNSIGNED NOT NULL DEFAULT 0,
      badge VARCHAR(50) NULL,
      seller_name VARCHAR(255) NOT NULL DEFAULT '',
      contact_phone VARCHAR(50) NULL,
      location VARCHAR(255) NOT NULL DEFAULT '',
      description TEXT NULL,
      is_published TINYINT(1) NOT NULL DEFAULT 1,
      status VARCHAR(32) NOT NULL DEFAULT 'published',
      submission_date DATETIME NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      product_id BIGINT UNSIGNED NULL,
      customer_name VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(50) NOT NULL,
      customer_address TEXT NULL,
      quantity INT UNSIGNED NOT NULL DEFAULT 1,
      total_price DECIMAL(12,2) NOT NULL DEFAULT 0,
      status VARCHAR(32) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_orders_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);
}
