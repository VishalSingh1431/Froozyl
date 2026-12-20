const express = require('express');
const rateLimit = require('express-rate-limit');
const pool = require('../config/db');

const router = express.Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many inquiries submitted. Please try again later.' },
});

// Health check
router.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', message: err.message });
  }
});

// Get company info
router.get('/company', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM company_info ORDER BY id ASC LIMIT 1');
    res.json(result.rows[0] || {});
  } catch (err) {
    console.error('Error fetching company info:', err);
    res.status(500).json({ error: 'Failed to fetch company information' });
  }
});

// Get active products (optional ?category= filter)
router.get('/products', async (req, res) => {
  try {
    const { category } = req.query;
    let query = 'SELECT * FROM products WHERE is_active = true';
    const params = [];

    if (category && category !== 'All') {
      params.push(category);
      query += ' AND category = $1';
    }

    query += ' ORDER BY id ASC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Submit wholesale inquiry
router.post('/inquiries', inquiryLimiter, async (req, res) => {
  try {
    const {
      customer_name,
      business_name = '',
      city = '',
      phone,
      whatsapp_number = '',
      product_name = 'General Wholesale Inquiry',
      quantity_cases = 50,
      message = '',
    } = req.body;

    if (!customer_name || !phone) {
      return res.status(400).json({ error: 'Name and phone number are required.' });
    }

    const result = await pool.query(
      `INSERT INTO inquiries
        (customer_name, business_name, city, phone, whatsapp_number, product_name, quantity_cases, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        customer_name.trim(),
        business_name.trim(),
        city.trim(),
        phone.trim(),
        whatsapp_number.trim() || phone.trim(),
        product_name.trim(),
        Number(quantity_cases) || 50,
        message.trim(),
      ]
    );

    res.status(201).json({ success: true, inquiry: result.rows[0] });
  } catch (err) {
    console.error('Error saving inquiry:', err);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

module.exports = router;
