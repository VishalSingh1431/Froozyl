-- Seed FrozyL (Detox Foods and Beverages) company info if empty
INSERT INTO company_info (
  name, tagline, about_text, address, google_maps_url,
  phone, whatsapp_number, email, certificates, logo_url
)
SELECT
  'FrozyL — Detox Foods and Beverages',
  'Har Boond Mein Taazgi, Har Ghoont Mein Thandak! — Sabka Taste, Pure Refreshment!',
  'Detox Foods and Beverages (FrozyL) is a GIDA, Gorakhpur-based beverage manufacturer with a 16 MT/Day production capacity. We craft refreshing carbonated soft drinks (CAMP-X), authentic spiced jeera beverages (Jalori & Punjabi Zeera), and pure packaged drinking water (SILCA) for wholesale distributors, retailers, and event suppliers.',
  'Plot No. B1-3, Sector-13, GIDA, Gorakhpur, Uttar Pradesh - 273209',
  'https://maps.google.com/maps?q=Detox+foods+and+beverages,+GIDA,+Gorakhpur&ll=26.7429986,83.2411057&z=16&output=embed',
  '+91 98891 85000 / +91 98382 82882',
  '918433325000',
  'detoxfoods2025@gmail.com',
  '[
    {"name": "FSSAI Central License", "number": "12726998000504 (Valid till 06-09-2031)"},
    {"name": "FSSAI License", "number": "12726998000229"},
    {"name": "ISO Certified", "number": "ISO 9001:2015"},
    {"name": "MSME ZED Bronze", "number": "UDYAM-UP-32-0097270"},
    {"name": "UPPCB Green Category", "number": "Consent Valid till 31/03/2028"}
  ]'::jsonb,
  '/images/frozyl-logo.jpg'
WHERE NOT EXISTS (SELECT 1 FROM company_info);

-- Seed FrozyL wholesale products
INSERT INTO products (name, slug, category, description, variants, highlights, image_url, accent_color)
VALUES
  (
    'CAMP-X Fresh Cola',
    'camp-x-fresh-cola',
    'Carbonated Drinks',
    'Bold, fizzy, and refreshing cola taste crafted for mass retail demand. A high-margin wholesale favorite across stores, dhabas, and events.',
    '[{"size": "200ml (MRP ₹10/-)", "bottles_per_case": 30}]'::jsonb,
    ARRAY['Bold Cola Taste', 'High Retail Margin', 'FSSAI Certified'],
    '/images/camp-x-cola.jpg',
    '#dc2626'
  ),
  (
    'CAMP-X Fresh Orange',
    'camp-x-fresh-orange',
    'Carbonated Drinks',
    'Zesty, tangy, and chilled orange carbonated beverage loved by all age groups.',
    '[{"size": "200ml (MRP ₹10/-)", "bottles_per_case": 30}]'::jsonb,
    ARRAY['Zesty Orange Fizz', '30 Pcs/Case Packing', 'Fast-Moving SKU'],
    '/images/camp-x-orange.jpg',
    '#ea580c'
  ),
  (
    'CAMP-X Lemon-Lime',
    'camp-x-lemon-lime',
    'Carbonated Drinks',
    'Clear, crisp, and refreshing lemon-lime carbonated drink for instant summer cooling.',
    '[{"size": "200ml (MRP ₹10/-)", "bottles_per_case": 30}]'::jsonb,
    ARRAY['Clear Crisp Refreshing', '30 Pcs/Case Packing', 'High Demand'],
    '/images/camp-x-lemon-lime.jpg',
    '#16a34a'
  ),
  (
    'JALORI ZEERA',
    'jalori-zeera',
    'Jeera & Spiced',
    'Traditional tangy roasted cumin drink with authentic Indian spices for digestion and refreshment.',
    '[{"size": "160ml (MRP ₹10/-)", "bottles_per_case": 24}]'::jsonb,
    ARRAY['Authentic Jalori Spices', '24 Pcs/Case Packing', '12 Months Shelf Life'],
    '/images/jalori-zeera.jpg',
    '#15803d'
  ),
  (
    'PUNJABI ZEERA',
    'punjabi-zeera',
    'Jeera & Spiced',
    'Rich,chatpata Punjabi-style spiced jeera beverage crafted for bold flavor lovers.',
    '[{"size": "160ml (MRP ₹10/-)", "bottles_per_case": 24}]'::jsonb,
    ARRAY['Chatpata Punjabi Masala', '24 Pcs/Case Packing', 'High Repeat Orders'],
    '/images/punjabi-zeera.jpg',
    '#ca8a04'
  ),
  (
    'SILCA Packaged Drinking Water',
    'silca-packaged-drinking-water',
    'Water',
    'Pure, hygienically bottled packaged drinking water for hotels, caterers, offices, and retail.',
    '[{"size": "1000ml (MRP ₹20/-)", "bottles_per_case": 12}, {"size": "500ml (MRP ₹15/-)", "bottles_per_case": 24}, {"size": "200ml (MRP ₹10/-)", "bottles_per_case": 48}]'::jsonb,
    ARRAY['Multi-Stage Purification', 'Tamper-Proof Cap', 'Bulk Event & Hotel Supply'],
    '/images/silca-water.jpg',
    '#0284c7'
  )
ON CONFLICT (slug) DO NOTHING;
