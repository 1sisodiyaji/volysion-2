import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await getPageBySlug('certificate-and-compliance');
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
    const page = await getPageBySlug('certificate-and-compliance');
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch {
    return <div>Page not found</div>;
  }
}
