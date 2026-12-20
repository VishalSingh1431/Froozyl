import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../services/api';

export default function InquiryForm({ company, products = [] }) {
  const [form, setForm] = useState({
    customer_name: '',
    business_name: '',
    city: '',
    phone: '',
    product_name: products[0]?.name || 'CAMP-X Fresh Cola',
    quantity_cases: 50,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanName = form.customer_name.trim();
    const cleanPhone = form.phone.replace(/[^0-9]/g, '');

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    const lines = [
      `Hello FroozyL team,`,
      '',
      `I would like a wholesale quote for ${form.product_name} (${form.quantity_cases} cases).`,
      '',
      `Name: ${cleanName}`,
      `Phone: ${form.phone.trim()}`,
    ];
    if (form.business_name.trim()) lines.push(`Business: ${form.business_name.trim()}`);
    if (form.city.trim()) lines.push(`City: ${form.city.trim()}`);
    if (form.message.trim()) lines.push(`Note: ${form.message.trim()}`);

    const waMessage = lines.join('\n');

    const waUrl = buildWhatsAppUrl(company?.whatsapp_number, waMessage);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-pink-50 border border-pink-200 rounded-2xl p-6 text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          Redirecting to WhatsApp!
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          Thank you, {form.customer_name}. Please tap <strong>Send</strong> in WhatsApp to complete your inquiry.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-pink-700 hover:underline"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-pink-100 p-5 sm:p-6 shadow-sm space-y-4">
      <h3 className="text-xl font-bold text-slate-900">Request Wholesale Quote</h3>
      {error && <p className="text-sm text-rose-600 bg-rose-50 p-3 rounded-xl">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
          <input
            type="text"
            required
            value={form.customer_name}
            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Business / Shop Name</label>
          <input
            type="text"
            value={form.business_name}
            onChange={(e) => setForm({ ...form, business_name: e.target.value })}
            placeholder="Enter shop or firm name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">City / State</label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="e.g. Gorakhpur, U.P."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Product</label>
          <select
            value={form.product_name}
            onChange={(e) => setForm({ ...form, product_name: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            {products.map((p) => (
              <option key={p.id} value={p.name}>{p.name}</option>
            ))}
            <option value="All Products / Mix">All Products / Mix</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Cases</label>
          <input
            type="number"
            min="1"
            value={form.quantity_cases}
            onChange={(e) => setForm({ ...form, quantity_cases: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Message (Optional)</label>
        <textarea
          rows="3"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share any specific bottle sizes or delivery requirements..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-5 rounded-xl transition-colors shadow-sm"
      >
        <WhatsAppIcon className="w-4 h-4" />
        Send on WhatsApp
      </button>
    </form>
  );
}
