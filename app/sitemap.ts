import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.magnovaelectronics.com'

  const pages = [
    '',
    '/home',
    '/profile',
    '/products',
    '/engineering-services',
    '/blog',
    '/contact',
    '/online-store',
    '/privacy-policy',
    '/terms',
    '/enquiry',
    '/assistance',
    '/engineering-services/design-support-for-magnetics',
    '/engineering-services/ppap-support',
    '/engineering-services/lean-line-setup',
    '/engineering-services/nva-automation',
    '/products/toroidal-transformers',
    '/products/inductors',
    '/products/high-frequency-transformers',
    '/products/current-transformers',
    '/products/custom-magnetic-components',
  ]

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
  }))
}