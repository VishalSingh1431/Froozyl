import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export default function SEO({ title, description, company, schemaData, image }) {
  const { pathname } = useLocation();
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = `${origin}${pathname}`;
  const ogImage = `${origin}${image || '/images/banners/banner-all-bottles.jpg'}`;

  const siteName = company?.name || 'FrozyL — Detox Foods and Beverages';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const metaDesc =
    description ||
    company?.tagline ||
    'Wholesale manufacturer of CAMP-X, Jalori & Punjabi Zeera, and SILCA Packaged Drinking Water in GIDA, Gorakhpur.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={ogImage} />
      {schemaData && (
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      )}
    </Helmet>
  );
}
