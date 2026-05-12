import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata({ params }: { params: { crmSlug: string } }): Promise<Metadata> {
  try {
    const page = await getPageBySlug(params.crmSlug);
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
  } catch(e) { return {}; }
}

export default async function Page({ params }: { params: { crmSlug: string } }) {
  try {
    const page = await getPageBySlug(params.crmSlug);
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch(e) {
    return <div>Page not found</div>;
  }
}
