import { getCustomers } from '@/lib/wp-graphql';
import Link from 'next/link';

export const metadata = {
  title: 'Customer Stories - Radius OIS',
  description: 'See how our customers succeed',
};

export default async function CustomerStoriesPage() {
  const customers = await getCustomers();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Customer Stories</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {customers.map(c => (
          <Link key={c.id} href={`/customer-stories/${c.slug}`} className="card border p-4 block hover:shadow-lg">
            <h3 className="font-bold text-lg">{c.title}</h3>
            <p className="text-gray-600 text-sm mt-2">{c.customerFields.industrySector}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
