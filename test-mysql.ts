
import 'dotenv/config';
import { DATABASE_NAME, db, initializeDatabase } from './src/backend/mysql';

async function testConnection() {
  try {
    await initializeDatabase();
    const [rows] = await db.query('SELECT DATABASE() AS db_name');

    console.log('MySQL Connected Successfully!');
    console.log(`Database: ${DATABASE_NAME}`);
    console.log(rows);

  } catch (error) {
    console.error('MySQL Connection Failed:', error);
  } finally {
    await db.end();
  }
}

testConnection();
