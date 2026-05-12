import { getNewsroom } from '@/lib/wp-graphql';
import Link from 'next/link';
export default async function Page() {
  const news = await getNewsroom();
  return <div className="container py-12"><h1 className="text-4xl font-bold mb-8">Newsroom</h1>
    <div className="space-y-4">{news.map(n => <Link href={`/newsroom/${n.slug}`} key={n.id} className="block border p-4">{n.title}</Link>)}</div></div>;
}
