import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../services/api';

const SLIDES = [
  {
    id: 'all-bottles',
    badge: 'Direct Manufacturer • 16 MT/Day',
    titleStart: 'Sabka Taste,',
    titleHighlight: 'Pure Refreshment!',
    subtitle:
      'FroozyL (Detox Foods & Beverages, GIDA Gorakhpur) — FSSAI, ISO 9001:2015 & MSME ZED certified wholesale supply.',
    highlights: ['16 MT/Day Plant', 'FSSAI & ISO 9001:2015', 'Pan-Region Dispatch'],
    bannerUrl: '/images/banners/banner-all-bottles.jpg',
    ctaText: 'Explore Range',
    ctaLink: '/products',
  },
  {
    id: 'campx',
    badge: 'High-Margin Carbonated Range',
    titleStart: 'CAMP-X',
    titleHighlight: 'Cola, Orange & Lime',
    subtitle:
      'Fast-moving 200ml (MRP ₹10/-) carbonated drinks packed 30 pcs/case for retail stores, dhabas & events.',
    highlights: ['200ml Bottles', '30 Pcs / Case', 'MRP ₹10/-'],
    bannerUrl: '/images/banners/banner-campx.jpg',
    ctaText: 'Order CAMP-X',
    ctaLink: '/products',
  },
  {
    id: 'zeera',
    badge: 'Traditional Spiced Refreshment',
    titleStart: 'Jalori &',
    titleHighlight: 'Punjabi Zeera',
    subtitle:
      'Tangy, fizzy roasted cumin beverages crafted with authentic Indian spices. Built for high repeat retail demand.',
    highlights: ['160ml Bottles', '24 Pcs / Case', '12 Months Shelf Life'],
    bannerUrl: '/images/banners/banner-zeera.jpg',
    ctaText: 'View Zeera',
    ctaLink: '/products',
  },
  {
    id: 'silca',
    badge: 'Multi-Stage Purified Water',
    titleStart: 'SILCA',
    titleHighlight: 'Packaged Water',
    subtitle:
      'Crystal-clear packaged drinking water with tamper-proof caps. Bulk supply for hotels, caterers, offices & supermarkets.',
    highlights: ['200ml / 500ml / 1L', '12–48 Pcs / Case', 'Bulk Event Supply'],
    bannerUrl: '/images/banners/banner-silca.jpg',
    ctaText: 'Water Quote',
    ctaLink: '/products',
  },
];

export default function HeroSlider({ company }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];
  const waUrl = buildWhatsAppUrl(
    company?.whatsapp_number,
    `Hello ${company?.name || ''}, I want wholesale rates for ${slide.titleStart} ${slide.titleHighlight}.`
  );

  const prevSlide = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) nextSlide();
    else if (diff < -45) prevSlide();
    setTouchStartX(null);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-gradient-to-r from-pink-100 via-pink-200/80 to-rose-300/75 border-b border-pink-300"
    >
      {/* Single-Row Side-by-Side Banner Layout on ALL Screens (Mobile, Tablet & Desktop) */}
      <div className="relative w-full h-[230px] sm:h-[360px] md:h-[460px] lg:h-[520px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Right-Aligned Bottle Banner Image */}
            <img
              src={slide.bannerUrl}
              alt={`${slide.titleStart} ${slide.titleHighlight}`}
              className="w-full h-full object-contain object-right"
            />

            {/* Left White/Pink Gradient for Crisp Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 sm:via-white/75 to-transparent pointer-events-none" />

            {/* Left-Side Text Content (Same Row as Right-Side Bottles) */}
            <div className="absolute inset-0 max-w-7xl mx-auto px-3 sm:px-8 lg:px-14 flex items-center">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.06 }}
                className="max-w-[58%] sm:max-w-md md:max-w-lg space-y-1.5 sm:space-y-3.5 md:space-y-4 text-left"
              >
                <span className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  {slide.badge}
                </span>

                <h1 className="text-lg sm:text-3xl md:text-4xl lg:text-[3.2rem] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  {slide.titleStart}{' '}
                  <span className="text-pink-600 block">{slide.titleHighlight}</span>
                </h1>

                <p className="text-[11px] sm:text-sm md:text-base text-slate-700 leading-snug sm:leading-relaxed line-clamp-2 md:line-clamp-none">
                  {slide.subtitle}
                </p>

                <div className="hidden md:flex flex-wrap gap-2">
                  {slide.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-lg bg-white/95 border border-pink-200 text-pink-800 text-xs font-semibold shadow-sm"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 md:gap-3 pt-1">
                  <Link
                    to={slide.ctaLink}
                    className="inline-flex items-center gap-1 md:gap-2 bg-pink-600 hover:bg-pink-700 text-white font-bold px-3 py-1.5 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg md:rounded-xl transition-all shadow-md shadow-pink-300/60 text-[11px] sm:text-xs md:text-sm"
                  >
                    {slide.ctaText}
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 md:gap-2 bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold px-3 py-1.5 sm:px-4 sm:py-2.5 md:px-5 md:py-3 rounded-lg md:rounded-xl transition-all shadow-sm text-[11px] sm:text-xs md:text-sm"
                  >
                    <WhatsAppIcon className="w-3 h-3 md:w-4 md:h-4 text-[#25D366]" />
                    Contact
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Left/Right Frosted Arrow Buttons (Tablet & Desktop) */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-pink-200 text-pink-700 shadow-md hover:bg-pink-600 hover:text-white transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-pink-200 text-pink-700 shadow-md hover:bg-pink-600 hover:text-white transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Progress Dots */}
        <div className="absolute bottom-2.5 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 md:gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 md:px-3.5 md:py-2 rounded-full border border-pink-200 shadow-sm">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 md:h-2.5 rounded-full transition-all duration-300 ${
                idx === index ? 'w-6 md:w-8 bg-pink-600' : 'w-1.5 md:w-2.5 bg-pink-200 hover:bg-pink-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
