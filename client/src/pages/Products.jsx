import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';

export default function Products({ company, products }) {
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All' ? products : products.filter((p) => p.category === selected);

  return (
    <>
      <SEO
        title="Wholesale Products"
        description="Browse our wholesale range of Lahori Jeera, Litchi Juice, and Pure Packaged Drinking Water."
        company={company}
      />

      <section className="py-14 bg-gradient-to-b from-pink-200 via-rose-200/90 to-pink-300/80 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Wholesale Product Catalog
            </h1>
            <p className="text-slate-600 mt-2">
              Select a category or inquire directly on WhatsApp for distributor pricing.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  selected === cat
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-pink-200 hover:bg-pink-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filtered.map((product, idx) => (
              <ProductCard key={product.id} product={product} company={company} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
