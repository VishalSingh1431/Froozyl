import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, CheckCircle2, Calculator } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../services/api';

export default function ProductCard({ product, company, index = 0 }) {
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const highlights = Array.isArray(product.highlights) ? product.highlights : [];
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [cases, setCases] = useState(variants[0]?.moq_cases || 50);

  const activeVariant = variants[selectedVariantIdx];
  const totalBottles = activeVariant ? (Number(cases) || 0) * (Number(activeVariant.bottles_per_case) || 0) : 0;

  const waMessage = activeVariant
    ? `Hello ${company?.name || ''}, I am interested in wholesale rates for *${product.name}* (${activeVariant.size}) — ${cases} cases (${totalBottles} bottles). Please share pricing.`
    : `Hello ${company?.name || ''}, I am interested in wholesale rates for *${product.name}*. Please share pricing and MOQ details.`;

  const waUrl = buildWhatsAppUrl(company?.whatsapp_number, waMessage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="bg-white/85 backdrop-blur-md rounded-2xl border border-pink-100/90 shadow-sm hover:shadow-xl hover:shadow-pink-200/50 hover:border-pink-200 transition-all overflow-hidden flex flex-col"
    >
      {/* Product Image */}
      <div
        className="h-44 sm:h-64 lg:h-80 relative flex items-center justify-center p-2 overflow-hidden bg-white border-b border-pink-100"
      >
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center text-center">
            <div
              className="w-16 h-28 rounded-2xl shadow-md flex items-center justify-center text-white font-bold text-xs px-2"
              style={{ backgroundColor: product.accent_color || '#16a34a' }}
            >
              {product.name.split(' ')[0]}
            </div>
          </div>
        )}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-200">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-1 sm:mb-2">{product.name}</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-none">{product.description}</p>

        {/* Highlights */}
        {highlights.length > 0 && (
          <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
            {highlights.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Wholesale Variants & Bulk Calculator */}
        {variants.length > 0 && (
          <div className="bg-emerald-50/50 rounded-xl p-2.5 sm:p-3 mb-3 sm:mb-5 border border-emerald-100 space-y-2 sm:space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Package className="w-3.5 h-3.5 text-emerald-600" />
              <span>Wholesale Packaging</span>
            </div>
            <div className="space-y-1">
              {variants.map((v, idx) => (
                <div key={idx} className="flex justify-between text-xs text-slate-600">
                  <span className="font-medium text-slate-800">{v.size}</span>
                  <span>{v.bottles_per_case} pcs/case</span>
                </div>
              ))}
            </div>

            {/* Quick Bulk Calculator */}
            <div className="pt-2 border-t border-slate-200/80 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                <Calculator className="w-3 h-3 text-emerald-600" />
                <span>Quick Order Calculator</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {variants.length > 1 ? (
                  <select
                    value={selectedVariantIdx}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setSelectedVariantIdx(idx);
                      setCases(variants[idx]?.moq_cases || 50);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                  >
                    {variants.map((v, idx) => (
                      <option key={idx} value={idx}>{v.size}</option>
                    ))}
                  </select>
                ) : (
                  <span className="rounded-lg border border-emerald-200 bg-white px-2 py-1 text-xs font-medium text-slate-700">
                    {activeVariant?.size}
                  </span>
                )}
                <input
                  type="number"
                  min="1"
                  value={cases}
                  onChange={(e) => setCases(e.target.value)}
                  className="w-16 sm:w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs"
                />
                <span className="text-[11px] font-medium text-slate-700">
                  = <strong>{totalBottles.toLocaleString()}</strong> btls
                </span>
              </div>
            </div>
          </div>
        )}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-semibold py-2 sm:py-2.5 px-4 rounded-xl transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Contact
        </a>
      </div>
    </motion.article>
  );
}
