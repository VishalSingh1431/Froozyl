import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Package,
  Inbox,
  Settings,
  Search,
  CheckCircle2,
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { API_ORIGIN, buildWhatsAppUrl } from '../services/api';

const EMPTY_VARIANT = { size: '200ml (MRP ₹10/-)', bottles_per_case: 30 };

const EMPTY_PRODUCT = {
  name: '',
  category: 'Carbonated Drinks',
  description: '',
  highlights: 'High Retail Margin, FSSAI Certified',
  accent_color: '#db2777',
  is_active: true,
  variants: [{ ...EMPTY_VARIANT }],
};

export default function AdminDashboard({ onDataChange }) {
  const [tab, setTab] = useState('products');
  const [inquiries, setInquiries] = useState([]);
  const [inquiryFilter, setInquiryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [company, setCompany] = useState({});
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [productImage, setProductImage] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    loadAll();
  }, [token]);

  async function authFetch(path, options = {}) {
    const res = await fetch(`${API_ORIGIN}${path}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 401) {
      localStorage.removeItem('admin_token');
      navigate('/admin');
      throw new Error('Session expired');
    }
    return res;
  }

  async function loadAll() {
    try {
      const [inqRes, prodRes, compRes] = await Promise.all([
        authFetch('/api/admin/inquiries'),
        authFetch('/api/admin/products'),
        fetch(`${API_ORIGIN}/api/company`),
      ]);
      setInquiries(await inqRes.json());
      setProducts(await prodRes.json());
      setCompany(await compRes.json());
    } catch (err) {
      console.error(err);
    }
  }

  function showToast(msg) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  }

  async function updateInquiryStatus(id, status) {
    await authFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    showToast('Lead status updated!');
    loadAll();
  }

  function startEditProduct(p) {
    setEditingId(p.id);
    setProductForm({
      name: p.name,
      category: p.category,
      description: p.description,
      highlights: Array.isArray(p.highlights) ? p.highlights.join(', ') : '',
      accent_color: p.accent_color || '#db2777',
      is_active: p.is_active !== false,
      variants: Array.isArray(p.variants) && p.variants.length > 0 ? p.variants : [{ ...EMPTY_VARIANT }],
    });
    setProductImage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setProductForm(EMPTY_PRODUCT);
    setProductImage(null);
  }

  async function handleSaveProduct(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', productForm.name);
      formData.append('category', productForm.category);
      formData.append('description', productForm.description);
      formData.append('highlights', productForm.highlights);
      formData.append('accent_color', productForm.accent_color);
      formData.append('is_active', String(productForm.is_active));
      formData.append('variants', JSON.stringify(productForm.variants));
      if (productImage) formData.append('image', productImage);

      const url = editingId ? `/api/admin/products/${editingId}` : '/api/admin/products';
      const method = editingId ? 'PUT' : 'POST';

      const res = await authFetch(url, { method, body: formData });
      if (res.ok) {
        showToast(editingId ? 'Product updated successfully!' : 'New product added!');
        cancelEdit();
        loadAll();
        onDataChange?.();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(id) {
    if (!confirm('Delete this product permanently?')) return;
    await authFetch(`/api/admin/products/${id}`, { method: 'DELETE' });
    showToast('Product deleted.');
    loadAll();
    onDataChange?.();
  }

  async function handleSaveCompany(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', company.name || '');
      formData.append('tagline', company.tagline || '');
      formData.append('about_text', company.about_text || '');
      formData.append('phone', company.phone || '');
      formData.append('whatsapp_number', company.whatsapp_number || '');
      formData.append('email', company.email || '');
      formData.append('business_hours', company.business_hours || '');
      formData.append('address', company.address || '');
      formData.append('google_maps_url', company.google_maps_url || '');
      if (logoFile) formData.append('logo', logoFile);

      const res = await authFetch('/api/admin/company', { method: 'PUT', body: formData });
      if (res.ok) {
        showToast('Company settings saved!');
        setLogoFile(null);
        loadAll();
        onDataChange?.();
      }
    } finally {
      setSaving(false);
    }
  }

  function logout() {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  }

  const newLeadsCount = inquiries.filter((i) => i.status === 'new').length;
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus = inquiryFilter === 'all' || inq.status === inquiryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (inq.customer_name || '').toLowerCase().includes(q) ||
      (inq.city || '').toLowerCase().includes(q) ||
      (inq.product_name || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-50 to-pink-100 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-pink-200 shadow-sm">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">FrozyL Admin Panel</h1>
            <p className="text-xs text-slate-500">Manage products, wholesale leads &amp; business details</p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <div className="bg-white rounded-2xl p-4 border border-pink-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">Products</p>
            <p className="text-xl sm:text-2xl font-extrabold text-pink-600 mt-0.5">{products.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-pink-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">Total Leads</p>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">{inquiries.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">New Leads</p>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-0.5">{newLeadsCount}</p>
          </div>
        </div>

        {statusMsg && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium px-4 py-3 rounded-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {statusMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'products', label: `Products (${products.length})`, icon: Package },
            { id: 'inquiries', label: `Leads (${inquiries.length})`, icon: Inbox },
            { id: 'settings', label: 'Company Settings', icon: Settings },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  tab === t.id
                    ? 'bg-pink-600 text-white shadow-md shadow-pink-200'
                    : 'bg-white text-slate-700 border border-pink-200 hover:bg-pink-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Products Tab */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveProduct}
              className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-pink-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-pink-600" />
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h2>
                {editingId && (
                  <button type="button" onClick={cancelEdit} className="text-xs font-semibold text-pink-600 hover:underline">
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CAMP-X Fresh Cola"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    placeholder="Carbonated Drinks"
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Visibility</label>
                  <select
                    value={productForm.is_active ? 'true' : 'false'}
                    onChange={(e) => setProductForm({ ...productForm, is_active: e.target.value === 'true' })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value="true">Active (Visible)</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Short wholesale product description..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Key Highlights (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="High Retail Margin, FSSAI Certified"
                  value={productForm.highlights}
                  onChange={(e) => setProductForm({ ...productForm, highlights: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              {/* Visual Size & Case Packing Editor */}
              <div className="space-y-2 bg-pink-50/70 p-3 rounded-xl border border-pink-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Bottle Sizes &amp; Case Packing</label>
                  <button
                    type="button"
                    onClick={() =>
                      setProductForm({
                        ...productForm,
                        variants: [...productForm.variants, { ...EMPTY_VARIANT }],
                      })
                    }
                    className="text-xs font-semibold text-pink-600 hover:underline"
                  >
                    + Add Size
                  </button>
                </div>
                {productForm.variants.map((v, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Size (e.g. 200ml (MRP ₹10/-))"
                      value={v.size}
                      onChange={(e) => {
                        const updated = [...productForm.variants];
                        updated[idx] = { ...updated[idx], size: e.target.value };
                        setProductForm({ ...productForm, variants: updated });
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        placeholder="Pcs/Case"
                        value={v.bottles_per_case}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx] = { ...updated[idx], bottles_per_case: Number(e.target.value) };
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      {productForm.variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = productForm.variants.filter((_, i) => i !== idx);
                            setProductForm({ ...productForm, variants: updated });
                          }}
                          className="text-rose-500 font-bold text-sm px-1.5"
                          title="Remove size"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Product Photo (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProductImage(e.target.files[0] || null)}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-pink-50 file:text-pink-700 file:font-semibold"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-pink-600 hover:bg-pink-700 disabled:opacity-60 text-white font-bold py-2.5 rounded-xl text-sm shadow-sm transition-colors"
              >
                {saving ? 'Saving...' : editingId ? 'Update Product' : 'Save Product'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white p-4 rounded-2xl border border-pink-200 shadow-sm flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {p.image_url && (
                      <img
                        src={p.image_url.startsWith('/') ? `${API_ORIGIN}${p.image_url}` : p.image_url}
                        alt={p.name}
                        className="w-14 h-14 rounded-xl object-contain border border-pink-100 bg-white shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 truncate">{p.name}</h3>
                        {!p.is_active && (
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-pink-600 font-medium">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => startEditProduct(p)}
                      className="p-2 text-slate-600 hover:bg-pink-50 hover:text-pink-600 rounded-lg transition-colors"
                      title="Edit Product"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inquiries / Leads Tab */}
        {tab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-pink-200">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, city, or product..."
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div className="flex gap-1.5">
                {['all', 'new', 'contacted', 'closed'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setInquiryFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${
                      inquiryFilter === st
                        ? 'bg-pink-600 text-white'
                        : 'bg-pink-50 text-pink-700 hover:bg-pink-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-pink-200 overflow-x-auto shadow-sm">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-pink-50 border-b border-pink-200 text-xs uppercase text-pink-800">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Product &amp; Qty</th>
                    <th className="p-4">City</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInquiries.map((inq) => (
                    <tr key={inq.id}>
                      <td className="p-4">
                        <div className="font-semibold text-slate-900">{inq.customer_name}</div>
                        <div className="text-xs text-slate-500">{inq.business_name || 'Direct'} • {inq.phone}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-slate-800">{inq.product_name}</div>
                        <div className="text-xs text-slate-500">{inq.quantity_cases} cases</div>
                      </td>
                      <td className="p-4 text-slate-600">{inq.city || '-'}</td>
                      <td className="p-4">
                        <select
                          value={inq.status}
                          onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                          className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs bg-white"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <a
                          href={buildWhatsAppUrl(
                            inq.whatsapp_number || inq.phone,
                            `Hello ${inq.customer_name}, thank you for your wholesale inquiry for ${inq.product_name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          Reply
                        </a>
                      </td>
                    </tr>
                  ))}
                  {filteredInquiries.length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-slate-500">
                        No matching inquiries found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Company Settings Tab */}
        {tab === 'settings' && (
          <form
            onSubmit={handleSaveCompany}
            className="bg-white p-6 rounded-2xl border border-pink-200 shadow-sm space-y-4 max-w-3xl"
          >
            <h2 className="font-bold text-slate-900 text-lg">Company &amp; Contact Settings</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={company.name || ''}
                  onChange={(e) => setCompany({ ...company, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number (with 91)</label>
                <input
                  type="text"
                  value={company.whatsapp_number || ''}
                  onChange={(e) => setCompany({ ...company, whatsapp_number: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number(s)</label>
                <input
                  type="text"
                  value={company.phone || ''}
                  onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={company.email || ''}
                  onChange={(e) => setCompany({ ...company, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Business Hours</label>
                <input
                  type="text"
                  value={company.business_hours || ''}
                  onChange={(e) => setCompany({ ...company, business_hours: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={company.tagline || ''}
                  onChange={(e) => setCompany({ ...company, tagline: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">About Us Description</label>
              <textarea
                rows="3"
                value={company.about_text || ''}
                onChange={(e) => setCompany({ ...company, about_text: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Factory / Office Address</label>
              <input
                type="text"
                value={company.address || ''}
                onChange={(e) => setCompany({ ...company, address: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Logo (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setLogoFile(e.target.files[0] || null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-pink-50 file:text-pink-700 file:font-semibold"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="bg-pink-600 hover:bg-pink-700 disabled:opacity-60 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-sm transition-colors"
            >
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
