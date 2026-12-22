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
    <header className="sticky top-0 z-40 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 border-b border-pink-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[84px] py-2 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-start shrink-0">
          {company?.logo_url ? (
            <img
              src={company.logo_url}
              alt={company.name}
              className="h-10 sm:h-12 w-auto object-contain bg-white px-2.5 py-1 rounded-xl shadow-sm"
            />
          ) : (
            <div className="h-11 w-11 rounded-xl bg-white text-pink-600 flex items-center justify-center shadow-sm">
              <Droplets className="w-6 h-6" />
            </div>
          )}
          <span className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-widest text-pink-100 leading-none mt-1.5">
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
                  active ? 'text-white font-semibold' : 'text-pink-100 hover:text-white'
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-white"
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
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/15"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-pink-700 border-b border-pink-500 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-pink-50 hover:text-white py-1"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
