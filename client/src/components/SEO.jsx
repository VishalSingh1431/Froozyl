import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, company, schemaData }) {
  const siteName = company?.name || 'FroozyL — Detox Foods and Beverages';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const metaDesc =
    description ||
    company?.tagline ||
    'Wholesale manufacturer of Lahori Jeera, Litchi Juice, and Pure Packaged Drinking Water.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      {schemaData && (
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      )}
    </Helmet>
  );
}
