const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'features/page.tsx', id: 18206, type: 'id' },
  { path: 'features/[featureSlug]/page.tsx', slug: true },
  { path: 'features/crm-connector/[crmSlug]/page.tsx', slug: true },
  { path: 'industries/page.tsx', id: 9295, type: 'id' },
  { path: 'industries/[industrySlug]/page.tsx', slug: true },
  { path: 'client/[slug]/page.tsx', slug: true },
  { path: 'contact-us/page.tsx', route: 'contact-us' },
  { path: 'plans-and-pricing/page.tsx', route: 'plans-and-pricing' },
  { path: 'integrations/page.tsx', route: 'integrations' },
  { path: 'demo-center/page.tsx', route: 'demo-center' },
  { path: 'certificate-and-compliance/page.tsx', route: 'certificate-and-compliance' }
];

const basePath = path.join(__dirname, 'app/(marketing)');

pages.forEach(p => {
  const fullPath = path.join(basePath, p.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });

  let content = '';

  if (p.slug) {
    content = `import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata({ params }: { params: { ${p.path.includes('Slug') ? p.path.match(/\[(.*?)\]/)[1] : 'slug'}: string } }): Promise<Metadata> {
  try {
    const page = await getPageBySlug(params.${p.path.includes('Slug') ? p.path.match(/\[(.*?)\]/)[1] : 'slug'});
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

export default async function Page({ params }: { params: { ${p.path.includes('Slug') ? p.path.match(/\[(.*?)\]/)[1] : 'slug'}: string } }) {
  try {
    const page = await getPageBySlug(params.${p.path.includes('Slug') ? p.path.match(/\[(.*?)\]/)[1] : 'slug'});
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch(e) {
    return <div>Page not found</div>;
  }
}
`;
  } else if (p.id) {
    content = `import { Metadata } from 'next';
import { getPageById } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await getPageById(${p.id});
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

export default async function Page() {
  try {
    const page = await getPageById(${p.id});
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch(e) {
    return <div>Page not found</div>;
  }
}
`;
  } else {
    content = `import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wp-rest';
import WPContent from '@/components/shared/WPContent';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await getPageBySlug('${p.route}');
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

export default async function Page() {
  try {
    const page = await getPageBySlug('${p.route}');
    return <WPContent html={page.content.rendered} pageId={page.id} />;
  } catch(e) {
    return <div>Page not found</div>;
  }
}
`;
  }

  fs.writeFileSync(fullPath, content);
});
console.log("Pages generated!");
