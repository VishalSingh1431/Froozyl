import React from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../services/api';

export default function WhatsAppButton({ company }) {
  const waUrl = buildWhatsAppUrl(
    company?.whatsapp_number,
    `Hello ${company?.name || ''}, I am interested in wholesale beverage supply. Please share your rate card.`
  );

  const primaryPhone = (company?.phone || '+919889185000').split('/')[0].trim().replace(/[^0-9+]/g, '');

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <a
        href={`tel:${primaryPhone}`}
        aria-label="Call Now"
        className="sm:hidden flex items-center justify-center w-12 h-12 bg-pink-600 hover:bg-pink-700 text-white rounded-full shadow-lg shadow-pink-300/50 transition-all hover:scale-105"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3 rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all hover:scale-105"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-semibold">Contact</span>
      </a>
    </div>
  );
}
