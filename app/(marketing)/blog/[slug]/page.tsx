import { getPostBySlug, getAllPostSlugs } from '@/lib/wp-rest';
export async function generateStaticParams() {
  return await getAllPostSlugs();
}
export default async function Page({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  return <div className="container py-12 max-w-4xl" dangerouslySetInnerHTML={{__html: post.content.rendered}} />;
}
