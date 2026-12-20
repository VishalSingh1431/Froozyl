import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import InquiryForm from '../components/InquiryForm';
import LocationMap from '../components/LocationMap';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SEO from '../components/SEO';
import { buildWhatsAppUrl } from '../services/api';

export default function Contact({ company, products }) {
  const waUrl = buildWhatsAppUrl(
    company?.whatsapp_number,
    `Hello ${company?.name || ''}, I would like to discuss wholesale distributorship.`
  );

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Contact ${company?.name} for wholesale beverage inquiries, distributor rates, and bulk orders.`}
        company={company}
      />

      <section className="py-14 bg-gradient-to-b from-pink-200 via-rose-200/90 to-pink-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Contact Us</h1>
            <p className="text-slate-600 mt-2">
              Reach out for wholesale rate cards, distributor partnerships, or bulk event orders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <InquiryForm company={company} products={products} />

            <div className="min-w-0 w-full space-y-6">
              <div className="bg-white rounded-2xl border border-pink-100 p-6 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">Direct Contact Details</h2>
                <div className="space-y-3 text-sm text-slate-700">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-pink-600 shrink-0" />
                    <span>{company?.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-pink-600 shrink-0" />
                    <span className="flex flex-wrap gap-x-2">
                      {(company?.phone || '').split('/').map((num, idx, arr) => {
                        const clean = num.trim();
                        const tel = clean.replace(/[^0-9+]/g, '');
                        return (
                          <React.Fragment key={idx}>
                            <a href={`tel:${tel}`} className="hover:text-pink-600 font-medium transition-colors">
                              {clean}
                            </a>
                            {idx < arr.length - 1 && <span>/</span>}
                          </React.Fragment>
                        );
                      })}
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-pink-600 shrink-0" />
                    <a href={`mailto:${company?.email}`} className="hover:text-pink-600 font-medium transition-colors">
                      {company?.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-pink-600 shrink-0" />
                    <span>{company?.business_hours}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Contact
                  </a>
                  <a
                    href="https://maps.app.goo.gl/5VnMLA8MzCnkcpBC8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="relative w-full rounded-2xl overflow-hidden border border-pink-200 h-64 sm:h-72 z-0">
                <LocationMap company={company} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
