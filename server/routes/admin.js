const express = require('express');
const pool = require('../config/db');
const authenticateAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// All routes below require valid Admin JWT
router.use(authenticateAdmin);

// Update company info
router.put('/company', upload.single('logo'), async (req, res) => {
  try {
    const {
      name,
      tagline,
      about_text,
      address,
      google_maps_url,
      phone,
      whatsapp_number,
      email,
      business_hours,
      certificates,
      social_links,
    } = req.body;

    const existing = await pool.query('SELECT * FROM company_info ORDER BY id ASC LIMIT 1');
    const current = existing.rows[0];
    const logoUrl = req.file ? `/uploads/${req.file.filename}` : current?.logo_url || '';

    const parsedCerts = typeof certificates === 'string' ? JSON.parse(certificates) : certificates;
    const parsedSocial = typeof social_links === 'string' ? JSON.parse(social_links) : social_links;

    const result = await pool.query(
      `UPDATE company_info SET
        name = $1, tagline = $2, about_text = $3, address = $4,
        google_maps_url = $5, phone = $6, whatsapp_number = $7, email = $8,
        business_hours = $9, certificates = $10, social_links = $11,
        logo_url = $12, updated_at = CURRENT_TIMESTAMP
       WHERE id = $13
       RETURNING *`,
      [
        name ?? current.name,
        tagline ?? current.tagline,
        about_text ?? current.about_text,
        address ?? current.address,
        google_maps_url ?? current.google_maps_url,
        phone ?? current.phone,
        whatsapp_number ?? current.whatsapp_number,
        email ?? current.email,
        business_hours ?? current.business_hours,
        JSON.stringify(parsedCerts ?? current.certificates),
        JSON.stringify(parsedSocial ?? current.social_links),
        logoUrl,
        current.id,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating company info:', err);
    res.status(500).json({ error: 'Failed to update company info' });
  }
});

// Get all products (including inactive) for admin
router.get('/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Create product
router.post('/products', upload.single('image'), async (req, res) => {
  try {
    const { name, category, description, variants, highlights, accent_color, is_active } = req.body;
    if (!name || !category || !description) {
      return res.status(400).json({ error: 'Name, category, and description are required.' });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const parsedVariants = typeof variants === 'string' ? JSON.parse(variants) : variants || [];
    const parsedHighlights = typeof highlights === 'string'
      ? highlights.split(',').map((h) => h.trim()).filter(Boolean)
      : highlights || [];

    const result = await pool.query(
      `INSERT INTO products (name, slug, category, description, variants, highlights, image_url, accent_color, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        name.trim(),
        slug,
        category.trim(),
        description.trim(),
        JSON.stringify(parsedVariants),
        parsedHighlights,
        imageUrl,
        accent_color || '#16a34a',
        is_active !== 'false' && is_active !== false,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
router.put('/products/:id', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const current = existing.rows[0];
    const { name, category, description, variants, highlights, accent_color, is_active } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : current.image_url;

    const parsedVariants = variants
      ? typeof variants === 'string' ? JSON.parse(variants) : variants
      : current.variants;

    const parsedHighlights = highlights !== undefined
      ? typeof highlights === 'string'
        ? highlights.split(',').map((h) => h.trim()).filter(Boolean)
        : highlights
      : current.highlights;

    const result = await pool.query(
      `UPDATE products SET
        name = $1, category = $2, description = $3, variants = $4,
        highlights = $5, image_url = $6, accent_color = $7, is_active = $8,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $9
       RETURNING *`,
      [
        name ?? current.name,
        category ?? current.category,
        description ?? current.description,
        JSON.stringify(parsedVariants),
        parsedHighlights,
        imageUrl,
        accent_color ?? current.accent_color,
        is_active !== undefined ? (is_active !== 'false' && is_active !== false) : current.is_active,
        id,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Get all inquiries
router.get('/inquiries', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

// Update inquiry status
router.patch('/inquiries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(
      'UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update inquiry status' });
  }
});

module.exports = router;
