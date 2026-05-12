import { Metadata } from 'next';
import { getPageById } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageById(3447);
  const yoast = page?.yoast_head_json;
  return {
    title: yoast?.title || 'Radius OIS',
    description: yoast?.description || '',
    openGraph: {
      title: yoast?.og_title || '',
      description: yoast?.og_description || '',
      images: yoast?.og_image?.map(img => img.url) ?? [],
    },
    alternates: { canonical: yoast?.canonical },
  };
}

export default async function HomePage() {
  const page = await getPageById(3447);
  
  if (!page) {
    return <div>Page not found</div>;
  }

  return (
    <WPContent 
      html={page.content?.rendered || ''} 
      pageId={page.id}
    />
  );
}
