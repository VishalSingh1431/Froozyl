-- Company Info Table (single row configuration)
CREATE TABLE IF NOT EXISTS company_info (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL DEFAULT 'FreshSip Beverages Pvt. Ltd.',
  tagline VARCHAR(500) DEFAULT 'Authentic Taste, Wholesale Scale — Lahori Jeera, Litchi Juice & Packaged Water',
  about_text TEXT DEFAULT 'We are a premier beverage manufacturing company specializing in refreshing Indian traditional drinks, fruit juices, and pure packaged drinking water for wholesale distributors, retailers, and event suppliers.',
  address TEXT DEFAULT 'Plot No. 42, Industrial Area, Phase II, City, State - 110001',
  google_maps_url TEXT DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000',
  phone VARCHAR(50) DEFAULT '+91 98765 43210',
  whatsapp_number VARCHAR(50) DEFAULT '919876543210',
  email VARCHAR(255) DEFAULT 'sales@freshsipbeverages.com',
  business_hours VARCHAR(255) DEFAULT 'Mon - Sat: 9:00 AM - 7:00 PM',
  certificates JSONB DEFAULT '[{"name": "FSSAI Certified", "number": "10021000000000"}, {"name": "ISO 22000:2018", "number": "ISO-FSMS-2024"}]'::jsonb,
  social_links JSONB DEFAULT '{"instagram": "https://instagram.com", "facebook": "https://facebook.com"}'::jsonb,
  logo_url VARCHAR(500) DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  variants JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights TEXT[] DEFAULT '{}',
  image_url VARCHAR(500) DEFAULT '',
  accent_color VARCHAR(20) DEFAULT '#16a34a',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wholesale Inquiries Table
CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  business_name VARCHAR(255) DEFAULT '',
  city VARCHAR(150) DEFAULT '',
  phone VARCHAR(50) NOT NULL,
  whatsapp_number VARCHAR(50) DEFAULT '',
  product_name VARCHAR(255) DEFAULT 'General Wholesale Inquiry',
  quantity_cases INTEGER DEFAULT 50,
  message TEXT DEFAULT '',
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admins Table
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
