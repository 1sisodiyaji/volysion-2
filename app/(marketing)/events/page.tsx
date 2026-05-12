import { getEvents } from '@/lib/wp-graphql';
import Link from 'next/link';
export default async function Page() {
  const events = await getEvents();
  return <div className="container py-12"><h1 className="text-4xl font-bold mb-8">Events</h1>
    <div className="space-y-4">{events.map(e => <Link href={`/events/${e.slug}`} key={e.id} className="block border p-4">{e.title}</Link>)}</div></div>;
}
