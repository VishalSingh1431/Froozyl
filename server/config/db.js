const { Pool } = require('pg');
require('dotenv').config();

const rawUrl = process.env.DATABASE_URL || '';
const needsSsl = rawUrl.includes('sslmode=') || process.env.NODE_ENV === 'production';
// Strip sslmode from URL so pg-connection-string doesn't override rejectUnauthorized: false
const cleanUrl = rawUrl.replace(/([?&])sslmode=[^&]*(&?)/i, (_, p1, p2) =>
  p1 === '?' && p2 ? '?' : p2 ? p1 : ''
);

const pool = new Pool({
  connectionString: cleanUrl,
  ssl: needsSsl ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
});

module.exports = pool;
