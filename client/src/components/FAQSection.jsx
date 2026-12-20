import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'What packaging sizes and case quantities do you offer?',
    a: 'CAMP-X (200ml) comes in 30 pcs/case, Jalori & Punjabi Zeera (160ml) come in 24 pcs/case, and SILCA Water comes in 1L (12 pcs/case), 500ml (24 pcs/case), and 200ml (48 pcs/case).',
  },
  {
    q: 'How is transport and delivery handled?',
    a: 'We dispatch bulk orders directly from our GIDA, Gorakhpur manufacturing plant (16 MT/Day capacity) via trusted regional transport partners or buyer-arranged vehicles.',
  },
  {
    q: 'What is the shelf life of FroozyL beverages?',
    a: 'Our carbonated drinks and spiced jeera beverages have up to 12 months shelf life when stored in a cool, dry place away from direct sunlight.',
  },
  {
    q: 'How can I become an authorized distributor in my area?',
    a: 'Click any Contact button on this site to message us on WhatsApp (+91 84333 25000) or submit the Wholesale Quote form with your city and shop name.',
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-8 sm:py-16 bg-gradient-to-b from-pink-300/75 to-rose-300/80 border-t border-pink-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Wholesale FAQs</h2>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Quick answers for distributors, wholesalers &amp; event suppliers.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:bg-pink-50/40 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-pink-600 shrink-0 transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-pink-50 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
