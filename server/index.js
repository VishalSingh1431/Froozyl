const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = require('./config/db');
const publicRoutes = require('./routes/public');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true,
}));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api', publicRoutes);
app.use('/api/admin', authRoutes);
app.use('/api/admin', adminRoutes);

// Dynamic SEO Sitemap
app.get('/sitemap.xml', async (req, res) => {
  const siteUrl = (process.env.SITE_URL || 'https://yourdomain.com').replace(/\/$/, '');
  const staticPages = ['', '/products', '/about', '/contact'];

  const urls = staticPages
    .map(
      (page) => `
  <url>
    <loc>${siteUrl}${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('');

  res.header('Content-Type', 'application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`);
});

// Initialize DB tables & default admin if DATABASE_URL is configured
async function initDatabase() {
  if (!process.env.DATABASE_URL) {
    console.warn('WARNING: DATABASE_URL not set. Copy .env.example to .env and add your Aiven PostgreSQL URL.');
    return;
  }

  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, 'sql', 'schema.sql'), 'utf8');
    const seedSql = fs.readFileSync(path.join(__dirname, 'sql', 'seed.sql'), 'utf8');
    await pool.query(schemaSql);
    await pool.query(seedSql);

    // Create default admin if none exists
    const adminCheck = await pool.query('SELECT COUNT(*) FROM admins');
    if (Number(adminCheck.rows[0].count) === 0) {
      const defaultEmail = process.env.ADMIN_EMAIL || 'admin@freshsip.com';
      const defaultPass = process.env.ADMIN_PASSWORD || 'Admin@123';
      const hash = await bcrypt.hash(defaultPass, 10);
      await pool.query('INSERT INTO admins (email, password_hash) VALUES ($1, $2)', [defaultEmail, hash]);
      console.log(`Default admin created: ${defaultEmail} / ${defaultPass}`);
    }

    console.log('Database initialized and ready.');
  } catch (err) {
    console.error('Database initialization error:', err.message);
  }
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  initDatabase();
});
