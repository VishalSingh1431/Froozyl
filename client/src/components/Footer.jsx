import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer({ company }) {
  return (
    <footer className="bg-gradient-to-br from-pink-600 via-rose-600 to-pink-700 text-white border-t border-pink-500 pt-9 pb-6 sm:pt-14 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
        <div>
          {company?.logo_url && (
            <img
              src={company.logo_url}
              alt={company?.name || 'FrozyL'}
              className="h-12 w-auto object-contain bg-white px-3 py-1.5 rounded-xl shadow-md mb-3"
            />
          )}
          <h3 className="text-white font-extrabold text-lg mb-2">
            {company?.name || 'FrozyL — Detox Foods and Beverages'}
          </h3>
          <p className="text-sm font-semibold text-white leading-relaxed">
            {company?.tagline}
          </p>
        </div>

        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm font-semibold text-white">
            <li><Link to="/" className="hover:text-pink-100 transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-pink-100 transition-colors">Wholesale Products</Link></li>
            <li><Link to="/about" className="hover:text-pink-100 transition-colors">About &amp; Certificates</Link></li>
            <li><Link to="/contact" className="hover:text-pink-100 transition-colors">Contact &amp; Map</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm font-semibold text-white">
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-3">
            Contact Info
          </h4>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
            <span>{company?.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-white shrink-0" />
            <span className="flex flex-wrap gap-x-2">
              {(company?.phone || '').split('/').map((num, idx, arr) => {
                const clean = num.trim();
                const tel = clean.replace(/[^0-9+]/g, '');
                return (
                  <React.Fragment key={idx}>
                    <a href={`tel:${tel}`} className="hover:text-white transition-colors">
                      {clean}
                    </a>
                    {idx < arr.length - 1 && <span>/</span>}
                  </React.Fragment>
                );
              })}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-white shrink-0" />
            <a href={`mailto:${company?.email}`} className="hover:text-pink-100 transition-colors">
              {company?.email}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-white shrink-0" />
            <span>{company?.business_hours}</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-pink-400/40 text-xs font-semibold text-white flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>© {new Date().getFullYear()} {company?.name || 'FrozyL'}. All rights reserved.</span>
        <span>Wholesale Beverage Manufacturing</span>
      </div>
    </footer>
  );
}
