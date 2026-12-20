import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Trash2, Edit3, MessageCircle, Package, Inbox, Settings } from 'lucide-react';
import { buildWhatsAppUrl } from '../services/api';

const EMPTY_VARIANT = { size: '200ml', bottles_per_case: 24, moq_cases: 50 };

const EMPTY_PRODUCT = {
  name: '',
  category: 'Jeera & Spiced',
  description: '',
  highlights: '12 Months Shelf Life, High Retail Margin',
  accent_color: '#15803d',
  variants: [{ ...EMPTY_VARIANT }],
};

export default function AdminDashboard({ onDataChange }) {
  const [tab, setTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [company, setCompany] = useState({});
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [productImage, setProductImage] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    loadAll();
  }, [token]);

  async function authFetch(url, options = {}) {
    const res = await fetch(url, {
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
        fetch('/api/company'),
      ]);
      setInquiries(await inqRes.json());
      setProducts(await prodRes.json());
      setCompany(await compRes.json());
    } catch (err) {
      console.error(err);
    }
  }

  async function updateInquiryStatus(id, status) {
    await authFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    loadAll();
  }

  function startEditProduct(p) {
    setEditingId(p.id);
    setProductForm({
      name: p.name,
      category: p.category,
      description: p.description,
      highlights: Array.isArray(p.highlights) ? p.highlights.join(', ') : '',
      accent_color: p.accent_color || '#15803d',
      variants: Array.isArray(p.variants) && p.variants.length > 0 ? p.variants : [{ ...EMPTY_VARIANT }],
    });
    setProductImage(null);
    setStatusMsg('');
  }

  function cancelEdit() {
    setEditingId(null);
    setProductForm(EMPTY_PRODUCT);
    setProductImage(null);
  }

  async function handleSaveProduct(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', productForm.name);
    formData.append('category', productForm.category);
    formData.append('description', productForm.description);
    formData.append('highlights', productForm.highlights);
    formData.append('accent_color', productForm.accent_color);
    formData.append('variants', JSON.stringify(productForm.variants));
    if (productImage) {
      formData.append('image', productImage);
    }

    const url = editingId ? `/api/admin/products/${editingId}` : '/api/admin/products';
    const method = editingId ? 'PUT' : 'POST';

    const res = await authFetch(url, { method, body: formData });
    if (res.ok) {
      setStatusMsg(editingId ? 'Product updated!' : 'Product added!');
      cancelEdit();
      loadAll();
      onDataChange?.();
    }
  }

  async function handleDeleteProduct(id) {
    if (!confirm('Delete this product?')) return;
    await authFetch(`/api/admin/products/${id}`, { method: 'DELETE' });
    loadAll();
    onDataChange?.();
  }

  async function handleSaveCompany(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', company.name || '');
    formData.append('whatsapp_number', company.whatsapp_number || '');
    formData.append('address', company.address || '');
    formData.append('google_maps_url', company.google_maps_url || '');
    if (logoFile) {
      formData.append('logo', logoFile);
    }

    const res = await authFetch('/api/admin/company', {
      method: 'PUT',
      body: formData,
    });
    if (res.ok) {
      setStatusMsg('Company settings saved!');
      setLogoFile(null);
      loadAll();
      onDataChange?.();
    }
  }

  function logout() {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-xs text-slate-500">Manage wholesale inquiries, products & company info</p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 px-3.5 py-2 rounded-xl"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {statusMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm px-4 py-3 rounded-xl">
            {statusMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
            { id: 'products', label: `Products (${products.length})`, icon: Package },
            { id: 'settings', label: 'Company Settings', icon: Settings },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  tab === t.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Inquiries Tab */}
        {tab === 'inquiries' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Product & Qty</th>
                  <th className="p-4">City</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inquiries.map((inq) => (
                  <tr key={inq.id}>
                    <td className="p-4">
                      <div className="font-semibold text-slate-900">{inq.customer_name}</div>
                      <div className="text-xs text-slate-500">{inq.business_name} • {inq.phone}</div>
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Reply
                      </a>
                    </td>
                  </tr>
                ))}
                {inquiries.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">
                      No wholesale inquiries yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Products Tab */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form onSubmit={handleSaveProduct} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" />
                  {editingId ? 'Edit Product' : 'Add Product'}
                </h2>
                {editingId && (
                  <button type="button" onClick={cancelEdit} className="text-xs text-slate-500 hover:underline">
                    Cancel
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder="Product Name (e.g. Mango Juice)"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Category (e.g. Fruit Juices)"
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows="3"
                placeholder="Description"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              {/* Visual Variant Editor */}
              <div className="space-y-2">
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
                    className="text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    + Add Size
                  </button>
                </div>
                {productForm.variants.map((v, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-1.5 items-center">
                    <input
                      type="text"
                      placeholder="200ml"
                      value={v.size}
                      onChange={(e) => {
                        const updated = [...productForm.variants];
                        updated[idx] = { ...updated[idx], size: e.target.value };
                        setProductForm({ ...productForm, variants: updated });
                      }}
                      className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        placeholder="Pcs/Case"
                        value={v.bottles_per_case}
                        onChange={(e) => {
                          const updated = [...productForm.variants];
                          updated[idx] = { ...updated[idx], bottles_per_case: Number(e.target.value) };
                          setProductForm({ ...productForm, variants: updated });
                        }}
                        className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                      />
                      {productForm.variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = productForm.variants.filter((_, i) => i !== idx);
                            setProductForm({ ...productForm, variants: updated });
                          }}
                          className="text-rose-500 text-xs px-1"
                          title="Remove"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Product Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProductImage(e.target.files[0] || null)}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-700 file:font-semibold"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm"
              >
                {editingId ? 'Update Product' : 'Save Product'}
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {p.image_url && (
                      <img src={p.image_url} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                    )}
                    <div>
                      <h3 className="font-bold text-slate-900">{p.name}</h3>
                      <p className="text-xs text-slate-500">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => startEditProduct(p)}
                      className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                      title="Edit Product"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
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

        {/* Company Settings Tab */}
        {tab === 'settings' && (
          <form onSubmit={handleSaveCompany} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 max-w-2xl">
            <h2 className="font-bold text-slate-900">Company & WhatsApp Settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={company.name || ''}
                  onChange={(e) => setCompany({ ...company, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number (with country code)</label>
                <input
                  type="text"
                  value={company.whatsapp_number || ''}
                  onChange={(e) => setCompany({ ...company, whatsapp_number: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Address</label>
              <input
                type="text"
                value={company.address || ''}
                onChange={(e) => setCompany({ ...company, address: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Google Maps Embed URL</label>
              <input
                type="text"
                value={company.google_maps_url || ''}
                onChange={(e) => setCompany({ ...company, google_maps_url: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Logo (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setLogoFile(e.target.files[0] || null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-700 file:font-semibold"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
