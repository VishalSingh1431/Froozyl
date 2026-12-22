export const API_ORIGIN = import.meta.env.VITE_API_URL || '';
const API_BASE = `${API_ORIGIN}/api`;

export const DEFAULT_COMPANY = {
  name: 'FrozyL — Detox Foods and Beverages',
  tagline: 'Har Boond Mein Taazgi, Har Ghoont Mein Thandak! — Sabka Taste, Pure Refreshment!',
  about_text:
    'Detox Foods and Beverages (FrozyL) is a GIDA, Gorakhpur-based beverage manufacturer with a 16 MT/Day production capacity. We craft refreshing carbonated soft drinks (CAMP-X), authentic spiced jeera beverages (Jalori & Punjabi Zeera), and pure packaged drinking water (SILCA) for wholesale distributors, retailers, and event suppliers.',
  address: 'Plot No. B1-3, Sector-13, GIDA, Gorakhpur, Uttar Pradesh - 273209',
  google_maps_url:
    'https://maps.google.com/maps?q=Detox+foods+and+beverages,+GIDA,+Gorakhpur&ll=26.7429986,83.2411057&z=16&output=embed',
  phone: '+91 98891 85000 / +91 98382 82882',
  whatsapp_number: '918433325000',
  email: 'detoxfoods2025@gmail.com',
  business_hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
  certificates: [
    { name: 'FSSAI Central License', number: '12726998000504 (Valid till 06-09-2031)' },
    { name: 'FSSAI License', number: '12726998000229' },
    { name: 'ISO Certified', number: 'ISO 9001:2015' },
    { name: 'MSME ZED Bronze', number: 'UDYAM-UP-32-0097270' },
    { name: 'UPPCB Green Category', number: 'Consent Valid till 31/03/2028' },
  ],
  social_links: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  logo_url: '/images/frozyl-logo.jpg',
};

export const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'CAMP-X Fresh Cola',
    slug: 'camp-x-fresh-cola',
    category: 'Carbonated Drinks',
    description:
      'Bold, fizzy, and refreshing cola taste crafted for mass retail demand. A high-margin wholesale favorite across stores, dhabas, and events.',
    variants: [{ size: '200ml (MRP ₹10/-)', bottles_per_case: 30 }],
    highlights: ['Bold Cola Taste', 'High Retail Margin', 'FSSAI Certified'],
    image_url: '/images/camp-x-cola.jpg',
    accent_color: '#dc2626',
  },
  {
    id: 2,
    name: 'CAMP-X Fresh Orange',
    slug: 'camp-x-fresh-orange',
    category: 'Carbonated Drinks',
    description: 'Zesty, tangy, and chilled orange carbonated beverage loved by all age groups.',
    variants: [{ size: '200ml (MRP ₹10/-)', bottles_per_case: 30 }],
    highlights: ['Zesty Orange Fizz', '30 Pcs/Case Packing', 'Fast-Moving SKU'],
    image_url: '/images/camp-x-orange.jpg',
    accent_color: '#ea580c',
  },
  {
    id: 3,
    name: 'CAMP-X Lemon-Lime',
    slug: 'camp-x-lemon-lime',
    category: 'Carbonated Drinks',
    description: 'Clear, crisp, and refreshing lemon-lime carbonated drink for instant summer cooling.',
    variants: [{ size: '200ml (MRP ₹10/-)', bottles_per_case: 30 }],
    highlights: ['Crisp, Clear & Refreshing', '30 Pcs/Case Packing', 'High Demand'],
    image_url: '/images/camp-x-lemon-lime.jpg',
    accent_color: '#16a34a',
  },
  {
    id: 4,
    name: 'JALORI ZEERA',
    slug: 'jalori-zeera',
    category: 'Jeera & Spiced',
    description: 'Traditional tangy roasted cumin drink with authentic Indian spices for digestion and refreshment.',
    variants: [{ size: '160ml (MRP ₹10/-)', bottles_per_case: 24 }],
    highlights: ['Authentic Jalori Spices', '24 Pcs/Case Packing', '12 Months Shelf Life'],
    image_url: '/images/jalori-zeera.jpg',
    accent_color: '#15803d',
  },
  {
    id: 5,
    name: 'PUNJABI ZEERA',
    slug: 'punjabi-zeera',
    category: 'Jeera & Spiced',
    description: 'Rich, tangy Punjabi-style spiced cumin beverage formulated for strong retail demand.',
    variants: [{ size: '160ml (MRP ₹10/-)', bottles_per_case: 24 }],
    highlights: ['Authentic Punjabi Spice Blend', '24 Pcs/Case Packing', 'High Repeat Orders'],
    image_url: '/images/punjabi-zeera.jpg',
    accent_color: '#ca8a04',
  },
  {
    id: 6,
    name: 'SILCA Packaged Drinking Water',
    slug: 'silca-packaged-drinking-water',
    category: 'Water',
    description: 'Pure, hygienically bottled packaged drinking water for hotels, caterers, offices, and retail.',
    variants: [
      { size: '1000ml (MRP ₹20/-)', bottles_per_case: 12 },
      { size: '500ml (MRP ₹15/-)', bottles_per_case: 24 },
      { size: '200ml (MRP ₹10/-)', bottles_per_case: 48 },
    ],
    highlights: ['Multi-Stage Purification', 'Tamper-Proof Cap', 'Bulk Event & Hotel Supply'],
    image_url: '/images/silca-water.jpg',
    accent_color: '#0284c7',
  },
];

export async function fetchCompany() {
  try {
    const res = await fetch(`${API_BASE}/company`);
    if (!res.ok) throw new Error('Failed to fetch company');
    const data = await res.json();
    return data && data.name ? data : DEFAULT_COMPANY;
  } catch {
    return DEFAULT_COMPANY;
  }
}

export async function fetchProducts(category = 'All') {
  try {
    const url = category && category !== 'All'
      ? `${API_BASE}/products?category=${encodeURIComponent(category)}`
      : `${API_BASE}/products`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : DEFAULT_PRODUCTS;
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_BASE}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to submit inquiry');
  }
  return res.json();
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = (whatsappNumber || '919876543210').replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
