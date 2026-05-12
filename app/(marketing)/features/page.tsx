import { Metadata } from 'next';
import { getPageById } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await getPageById(18206);
    const yoast = page.yoast_head_json;
    return {
      title: yoast?.title,
      description: yoast?.description,
      openGraph: {
        title: yoast?.og_title,
        description: yoast?.og_description,
        images: yoast?.og_image?.map(img => img.url) ?? [],
      },
      alternates: { canonical: yoast?.canonical },
    };
  } catch { return {}; }
}

export default async function Page() {
  try {
    const page = await getPageById(18206);
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch {
    return <div>Page not found</div>;
  }
}
