import { WPPage, WPPost, MenuItem } from './types';

const WP_BASE_URL = process.env.WP_BASE_URL || 'https://radius-ois.ai';

async function fetchWP<T>(endpoint: string, revalidate: number = 3600): Promise<T> {
  const url = `${WP_BASE_URL}/wp-json${endpoint}`;
  const response = await fetch(url, {
    next: { revalidate, tags: ['wp-content'] },
  });

  if (!response.ok) {
    throw new Error(`WordPress REST API Error: Failed to fetch ${url} - ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function getPageBySlug(slug: string, revalidate: number = 3600): Promise<WPPage> {
  const pages = await fetchWP<WPPage[]>(`/wp/v2/pages?slug=${slug}&_embed`, revalidate);
  if (!pages.length) {
    throw new Error(`Page not found for slug: ${slug}`);
  }
  return pages[0];
}

export async function getPageById(id: number, revalidate: number = 3600): Promise<WPPage> {
  return fetchWP<WPPage>(`/wp/v2/pages/${id}?_embed`, revalidate);
}

export async function getElementsKitTemplate(id: number, revalidate: number = 3600): Promise<WPPage> {
  // ElementsKit templates might be exposed under elementskit_template. If not, this gracefully handles it
  return fetchWP<WPPage>(`/wp/v2/elementskit_template/${id}?_embed`, revalidate).catch(err => {
    console.warn(`Could not fetch elementskit_template ${id}. Falling back to pages endpoint.`);
    return fetchWP<WPPage>(`/wp/v2/pages/${id}?_embed`, revalidate);
  });
}

export async function getAllPageSlugs(revalidate: number = 3600): Promise<{ slug: string }[]> {
  // Fetching only slugs to optimize response
  const pages = await fetchWP<WPPage[]>(`/wp/v2/pages?_fields=slug&per_page=100`, revalidate);
  return pages.map(page => ({ slug: page.slug }));
}

export async function getAllPosts(revalidate: number = 3600): Promise<WPPost[]> {
  return fetchWP<WPPost[]>(`/wp/v2/posts?_embed&per_page=100`, revalidate);
}

export async function getPostBySlug(slug: string, revalidate: number = 3600): Promise<WPPost> {
  const posts = await fetchWP<WPPost[]>(`/wp/v2/posts?slug=${slug}&_embed`, revalidate);
  if (!posts.length) {
    throw new Error(`Post not found for slug: ${slug}`);
  }
  return posts[0];
}

export async function getAllPostSlugs(revalidate: number = 3600): Promise<{ slug: string }[]> {
  const posts = await fetchWP<WPPost[]>(`/wp/v2/posts?_fields=slug&per_page=100`, revalidate);
  return posts.map(post => ({ slug: post.slug }));
}

export async function getMenuByLocation(location: string, revalidate: number = 3600): Promise<MenuItem[]> {
  // Typical endpoint for menus via a plugin like WP API Menus, 
  // or the one requested in prompt: `/menus/v1/menus/primary`
  return fetchWP<MenuItem[]>(`/menus/v1/menus/${location}`, revalidate);
}
