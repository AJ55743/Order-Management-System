const mysql = require('mysql2/promise');
const env = require('../config/env');
const { sequelize, Product } = require('../models');
async function ensureDatabaseExists() {
  const connection = await mysql.createConnection({
    host: env.DB.host,
    port: env.DB.port,
    user: env.DB.user,
    password: env.DB.password,
  });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${env.DB.database}\`;`);
  await connection.end();
}
async function initDatabase() {
  console.log('[DB Init] Starting database initialisation via Sequelize...');
  try {
    await ensureDatabaseExists();
    await sequelize.authenticate();
    console.log('[DB Init] ✓ Connection has been established successfully.');
    await sequelize.sync({ force: false, alter: true });
    console.log('[DB Init] ✓ Database schema synced');
    const count = await Product.count();
    if (count === 0) {
      await Product.bulkCreate([
        { name: 'Wireless Headphones', price: 4999.00, stock_quantity: 50 },
        { name: 'Mechanical Keyboard', price: 7499.00, stock_quantity: 30 },
        { name: 'USB-C Hub 7-in-1', price: 2499.00, stock_quantity: 100 },
        { name: 'Ergonomic Mouse', price: 3299.00, stock_quantity: 75 },
        { name: '27" 4K Monitor', price: 32999.00, stock_quantity: 15 },
        { name: 'Laptop Stand', price: 1899.00, stock_quantity: 60 },
        { name: 'Webcam 1080p', price: 2999.00, stock_quantity: 40 },
        { name: 'Desk Lamp LED', price: 1499.00, stock_quantity: 80 }
      ], { ignoreDuplicates: true });
      console.log('[DB Init] ✓ Seed data inserted');
    } else {
      console.log('[DB Init] ✓ products table already has data – skipping seed');
    }
    console.log('[DB Init] ✓ Database ready');
  } catch (err) {
    console.error('[DB Init] ✗ Failed:', err);
    throw err;
  }
}
if (require.main === module) {
  initDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
module.exports = initDatabase;
