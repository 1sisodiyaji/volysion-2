import { getAllPosts } from '@/lib/wp-rest';
import Link from 'next/link';
export default async function Page() {
  const posts = await getAllPosts();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map(p => (
          <Link key={p.id} href={`/blog/${p.slug}`} className="border p-4">
            <h3 className="font-bold">{p.title.rendered}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
