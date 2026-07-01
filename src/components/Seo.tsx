import { Helmet } from 'react-helmet-async';
import { site } from '@/data/site';

/**
 * Centralised SEO: title, meta description, Open Graph, Twitter cards, and
 * Restaurant structured data (JSON-LD) for rich search results.
 */
export function Seo() {
  const { address } = site;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    description: site.description,
    servesCuisine: ['Hyderabadi', 'Indian', 'Biryani'],
    priceRange: '₹₹',
    telephone: site.phone,
    url: site.url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: address.country,
    },
    openingHours: 'Mo-Su 12:00-23:00',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1200',
    },
  };

  const ogImage =
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80';

  return (
    <Helmet>
      <html lang="en" />
      <title>{`${site.name} — ${site.tagline}`}</title>
      <meta name="description" content={site.description} />
      <link rel="canonical" href={site.url} />

      {/* Open Graph */}
      <meta property="og:type" content="restaurant" />
      <meta property="og:title" content={`${site.name} — ${site.tagline}`} />
      <meta property="og:description" content={site.description} />
      <meta property="og:url" content={site.url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={site.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${site.name} — ${site.tagline}`} />
      <meta name="twitter:description" content={site.description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
