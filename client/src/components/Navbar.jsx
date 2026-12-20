import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Droplets } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../services/api';

export default function Navbar({ company }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const waUrl = buildWhatsAppUrl(
    company?.whatsapp_number,
    `Hello ${company?.name || ''}, I would like to inquire about wholesale beverage rates.`
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[84px] py-2 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-start shrink-0">
          {company?.logo_url ? (
            <img
              src={company.logo_url}
              alt={company.name}
              className="h-10 sm:h-14 w-auto object-contain"
            />
          ) : (
            <div className="h-11 w-11 rounded-xl bg-pink-600 text-white flex items-center justify-center shadow-sm">
              <Droplets className="w-6 h-6" />
            </div>
          )}
          <span className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-widest text-pink-700 leading-none mt-1">
            Detox Foods &amp; Beverages
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  active ? 'text-pink-600' : 'text-slate-600 hover:text-pink-600'
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-pink-600"
                  />
                )}
              </Link>
            );
          })}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-slate-700 hover:text-emerald-600 py-1"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-pink-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
