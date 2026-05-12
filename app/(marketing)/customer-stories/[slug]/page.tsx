import { getCustomers, getCustomerBySlug } from '@/lib/wp-graphql';
import CustomerStoryComp from '@/components/customers/CustomerStory';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const items = await getCustomers();
  return items.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = await getCustomerBySlug(params.slug);
  return {
    title: `${c.title} - Customer Story`,
    description: c.customerFields.industrySector
  };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const c = await getCustomerBySlug(params.slug);
  return <CustomerStoryComp customer={c} />;
}
