import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;

  return [
    { url: base,                      lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/carta`,           lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/reservations`,    lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${base}/nosotros`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contacto`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/privacidad`,      lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${base}/aviso-legal`,     lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.2 },
  ];
}
