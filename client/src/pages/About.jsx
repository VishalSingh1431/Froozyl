import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Factory, ShieldCheck, Package, Leaf, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SEO from '../components/SEO';
import { buildWhatsAppUrl } from '../services/api';

const STATS = [
  { label: 'Daily Capacity', value: '16 MT/Day', icon: Factory, accent: 'bg-pink-100 text-pink-700' },
  { label: 'Wholesale SKUs', value: '6 Products', icon: Package, accent: 'bg-emerald-100 text-emerald-700' },
  { label: 'Quality Standard', value: 'ISO 9001:2015', icon: ShieldCheck, accent: 'bg-pink-100 text-pink-700' },
  { label: 'Eco Compliance', value: 'UPPCB Green', icon: Leaf, accent: 'bg-emerald-100 text-emerald-700' },
];

const PILLARS = [
  'Direct-from-factory pricing with strong retail & distributor margins',
  'Hygienic automated bottling with multi-stage water purification',
  'Consistent stock availability for retail stores, dhabas, hotels & events',
  'Reliable pan-region transport dispatch from GIDA, Gorakhpur',
];

const GALLERY_ITEMS = [
  { name: 'CAMP-X Fresh Cola', size: '200ml', image: '/images/camp-x-cola.jpg' },
  { name: 'CAMP-X Fresh Orange', size: '200ml', image: '/images/camp-x-orange.jpg' },
  { name: 'CAMP-X Lemon-Lime', size: '200ml', image: '/images/camp-x-lemon-lime.jpg' },
  { name: 'JALORI ZEERA', size: '160ml', image: '/images/jalori-zeera.jpg' },
  { name: 'PUNJABI ZEERA', size: '160ml', image: '/images/punjabi-zeera.jpg' },
  { name: 'SILCA Water', size: '200ml – 1L', image: '/images/silca-water.jpg' },
];

export default function About({ company }) {
  const certificates = Array.isArray(company?.certificates) ? company.certificates : [];
  const waUrl = buildWhatsAppUrl(
    company?.whatsapp_number,
    `Hello ${company?.name || ''}, I would like to know more about wholesale distributorship.`
  );

  return (
    <>
      <SEO
        title="About Us & Certifications"
        description={company?.about_text}
        company={company}
      />

      {/* Vibrant Hero Header */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 border-b border-pink-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto space-y-4"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider shadow-sm">
              GIDA, Gorakhpur • Certified Beverage Manufacturer
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              About <span className="text-pink-600">{company?.name || 'FroozyL'}</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-700 leading-relaxed">
              {company?.about_text}
            </p>
          </motion.div>

          {/* 4 Manufacturing Highlights (2x2 Mobile, 4-Col Desktop) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-8 sm:mt-12">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-pink-200 shadow-sm text-left flex items-start gap-3"
                >
                  <div className={`p-2 sm:p-2.5 rounded-xl shrink-0 ${stat.accent}`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-lg font-extrabold text-slate-900 leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 mt-0.5">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2-Column Brand Story & Official Poster Showcase */}
      <section className="py-10 sm:py-16 bg-white border-b border-pink-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-600">
              Why Partner With Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Crafted for Taste, <span className="text-pink-600">Built for Wholesale</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From fizzy carbonated favorites under <strong>CAMP-X</strong> to traditional{' '}
              <strong>Jalori &amp; Punjabi Zeera</strong> and pure <strong>SILCA</strong> drinking water,
              every batch is bottled for freshness, shelf stability, and fast retail turnover.
            </p>
            <ul className="space-y-2.5 pt-1">
              {PILLARS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 p-3 sm:p-5 rounded-3xl border border-pink-200 shadow-lg shadow-pink-200/50">
              <img
                src="/images/froozyl-poster.jpg"
                alt="FroozyL Official Product Lineup Poster"
                className="w-full rounded-2xl border border-white shadow-sm object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Photo Gallery */}
      <section className="py-10 sm:py-14 bg-pink-50 border-b border-pink-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600">
                Product Gallery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Every Bottle, Crafted to Refresh
              </h2>
            </div>
            <Link
              to="/products"
              className="text-xs sm:text-sm font-semibold text-pink-600 hover:text-pink-700 inline-flex items-center gap-1"
            >
              View Packaging &amp; Rates <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <Link
                key={idx}
                to="/products"
                className="group bg-white rounded-2xl border border-pink-200 p-2.5 sm:p-3 shadow-sm hover:shadow-lg hover:shadow-pink-200/60 transition-all flex flex-col items-center text-center"
              >
                <div className="w-full h-36 sm:h-44 flex items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm mt-2.5 leading-tight">
                  {item.name}
                </h3>
                <span className="text-[11px] font-semibold text-pink-600 mt-0.5">
                  {item.size}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vibrant Certifications Section */}
      <section className="py-10 sm:py-16 bg-gradient-to-b from-pink-200 via-rose-200/90 to-pink-300/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-white border border-pink-200 text-emerald-600 shadow-sm mb-3">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Quality &amp; Certifications
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Verified government &amp; food-safety registrations for trusted wholesale distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-pink-200 shadow-sm flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-sm">{cert.name}</h3>
                  {cert.number && (
                    <p className="text-xs text-slate-600 mt-1 break-words">{cert.number}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Wholesale CTA Strip */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">Ready to Stock FroozyL Beverages?</h2>
            <p className="text-pink-100 text-xs sm:text-sm mt-1">
              Explore our wholesale range or message us directly for distributor pricing.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 bg-white text-pink-700 hover:bg-pink-50 font-bold px-5 py-2.5 rounded-xl shadow-md transition-colors text-xs sm:text-sm"
            >
              Explore Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-colors text-xs sm:text-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Contact
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
