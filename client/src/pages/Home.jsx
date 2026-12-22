import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Factory, Handshake, Navigation } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import InquiryForm from '../components/InquiryForm';
import FAQSection from '../components/FAQSection';
import LocationMap from '../components/LocationMap';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SEO from '../components/SEO';
import { buildWhatsAppUrl } from '../services/api';

export default function Home({ company, products }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company?.name,
    description: company?.about_text || company?.tagline,
    telephone: company?.phone,
    email: company?.email,
    hasMap: 'https://maps.app.goo.gl/5VnMLA8MzCnkcpBC8',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.7429986,
      longitude: 83.2411057,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No. B1-3, Sector-13, GIDA',
      addressLocality: 'Gorakhpur',
      addressRegion: 'UP',
      postalCode: '273209',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SEO
        description={company?.tagline}
        company={company}
        schemaData={orgSchema}
      />

      {/* Full-Width Hero Slider just below Navbar */}
      <HeroSlider company={company} />

      {/* Why Partner With Us */}
      <section className="py-6 sm:py-14 bg-white border-b border-pink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-8">
          <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-5 rounded-2xl bg-pink-100/70 border border-pink-200">
            <div className="p-2 sm:p-3 rounded-xl bg-pink-200 text-pink-700 shrink-0">
              <Factory className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-0.5 sm:mb-1">Direct Factory Pricing</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">High retail margins with zero middlemen for distributors &amp; wholesalers.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-5 rounded-2xl bg-pink-100/70 border border-pink-200">
            <div className="p-2 sm:p-3 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-0.5 sm:mb-1">FSSAI &amp; ISO Certified</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">Hygienic automated bottling with strict quality &amp; shelf-life testing.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-5 rounded-2xl bg-pink-100/70 border border-pink-200">
            <div className="p-2 sm:p-3 rounded-xl bg-pink-200 text-pink-700 shrink-0">
              <Truck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-0.5 sm:mb-1">Fast Bulk Dispatch</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-snug">Reliable pan-region transport for 50 to 5,000+ case orders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8 sm:py-16 bg-gradient-to-b from-pink-200 via-rose-200/90 to-pink-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 sm:mb-10 gap-2 sm:gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Our Wholesale Range</h2>
              <p className="text-xs sm:text-base text-slate-600 mt-1">Fast-moving beverages crafted for retail &amp; bulk distribution.</p>
            </div>
            <Link to="/products" className="text-xs sm:text-sm font-semibold text-pink-600 hover:text-pink-700 inline-flex items-center gap-1">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product, idx) => (
              <ProductCard key={product.id} product={product} company={company} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Become a Distributor Strip */}
      <section className="py-7 sm:py-12 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-start gap-4 text-center md:text-left">
            <div className="hidden sm:flex p-3.5 rounded-2xl bg-white/15 shrink-0">
              <Handshake className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold">Become an Authorized Distributor</h2>
              <p className="text-pink-100 text-xs sm:text-base mt-1">
                16 MT/Day Manufacturing Capacity • Bulk Wholesale Supply • Dedicated Transport Support
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              company?.whatsapp_number,
              `Hello ${company?.name || ''}, I am interested in becoming an authorized wholesale distributor.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-pink-700 hover:bg-pink-50 font-bold px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-xl shadow-lg transition-colors shrink-0 text-xs sm:text-sm"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            Contact
          </a>
        </div>
      </section>

      {/* Wholesale Inquiry + Map */}
      <section className="py-8 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-start">
          <InquiryForm company={company} products={products} />

          <div className="min-w-0 w-full space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Visit Our Manufacturing Unit</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 break-words">{company?.address}</p>
              </div>
              <a
                href="https://maps.app.goo.gl/5VnMLA8MzCnkcpBC8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Directions
              </a>
            </div>
            <div className="relative w-full rounded-2xl overflow-hidden border border-pink-200 h-64 sm:h-80 z-0">
              <LocationMap company={company} />
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
