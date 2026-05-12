import { MetadataRoute } from 'next';
import { getAllPageSlugs, getAllPostSlugs } from '@/lib/wp-rest';
import { getCareers, getCustomers, getReleaseNotes, getEvents, getNewsroom } from '@/lib/wp-graphql';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://radius-ois.ai';
  
  const [pages, posts, careers, customers, notes, events, news] = await Promise.all([
    getAllPageSlugs().catch(() => []),
    getAllPostSlugs().catch(() => []),
    getCareers().catch(() => []),
    getCustomers().catch(() => []),
    getReleaseNotes().catch(() => []),
    getEvents().catch(() => []),
    getNewsroom().catch(() => [])
  ]);

  const sitemapUrls = [
    { url: baseUrl, lastModified: new Date() },
    ...pages.map(p => ({ url: `${baseUrl}/${p.slug}`, lastModified: new Date() })),
    ...posts.map(p => ({ url: `${baseUrl}/blog/${p.slug}`, lastModified: new Date() })),
    ...careers.map(c => ({ url: `${baseUrl}/careers/${c.slug}`, lastModified: new Date() })),
    ...customers.map(c => ({ url: `${baseUrl}/customer-stories/${c.slug}`, lastModified: new Date() })),
    ...notes.map(n => ({ url: `${baseUrl}/release-notes/${n.slug}`, lastModified: new Date() })),
    ...events.map(e => ({ url: `${baseUrl}/events/${e.slug}`, lastModified: new Date() })),
    ...news.map(n => ({ url: `${baseUrl}/newsroom/${n.slug}`, lastModified: new Date() }))
  ];

  return sitemapUrls;
}
