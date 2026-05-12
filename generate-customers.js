const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, 'components/customers');
fs.mkdirSync(basePath, { recursive: true });

const compContent = `import { CustomerStory } from '@/lib/types';
import WPImage from '@/components/shared/WPImage';
import RichText from '@/components/shared/RichText';

export default function CustomerStoryComp({ customer }: { customer: CustomerStory }) {
  const fields = customer.customerFields;

  return (
    <article className="customer-story">
      <header className="hero">
        <WPImage image={fields.heroImage} className="w-full h-auto" />
        <div className="container py-8">
          <WPImage image={fields.clientLogo} className="w-48 h-auto mb-4" />
          <h1 className="text-4xl font-bold">{customer.title}</h1>
          <p className="industry">Industry: {fields.industrySector}</p>
        </div>
      </header>

      <section className="container py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Challenges</h2>
            <RichText html={fields.challenges} />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Key Features</h2>
            <RichText html={fields.keyFeatures} />
          </div>
        </div>
      </section>

      <section className="stats bg-gray-50 py-12">
        <div className="container flex flex-col md:flex-row justify-between gap-8">
          <div className="stat-box text-center">
            <WPImage image={fields.firstBoxIcon} className="mx-auto h-12 w-12" />
            <div className="text-3xl font-bold mt-4">{fields.firstBoxNumber}</div>
            <p>{fields.firstBoxText}</p>
          </div>
          <div className="stat-box text-center">
            <WPImage image={fields.secondBoxIcon} className="mx-auto h-12 w-12" />
            <div className="text-3xl font-bold mt-4">{fields.secondBoxNumber}</div>
            <p>{fields.secondBoxText}</p>
          </div>
          <div className="stat-box text-center">
            <WPImage image={fields.thirdBoxIcon} className="mx-auto h-12 w-12" />
            <div className="text-3xl font-bold mt-4">{fields.thirdBoxNumber}</div>
            <p>{fields.thirdBoxText}</p>
          </div>
        </div>
      </section>

      <section className="details container py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">The Opportunity</h2>
          <RichText html={fields.theOpportunity} />
        </div>
        <div className="mb-12 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4">The Strategy</h2>
            <RichText html={fields.theStrategy} />
          </div>
          <div className="flex-1">
            <WPImage image={fields.theStrategyImage} className="w-full rounded" />
          </div>
        </div>
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">The Outcome</h2>
          <RichText html={fields.theOutcome} />
        </div>
      </section>

      {fields.testimonial && (
        <section className="testimonial bg-blue-50 py-12">
          <div className="container flex flex-col items-center text-center max-w-4xl">
            <WPImage image={fields.customerPhoto} className="w-24 h-24 rounded-full mb-6" />
            <blockquote className="text-xl italic mb-6">"{fields.testimonial}"</blockquote>
            <div className="font-bold">{fields.testimonialName}</div>
            <div className="text-gray-600">{fields.testimonialDescription}</div>
          </div>
        </section>
      )}
    </article>
  );
}
`;
fs.writeFileSync(path.join(basePath, 'CustomerStory.tsx'), compContent);

const pagesPath = path.join(__dirname, 'app/(marketing)/customer-stories');
fs.mkdirSync(pagesPath, { recursive: true });

const listContent = `import { getCustomers } from '@/lib/wp-graphql';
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
          <Link key={c.id} href={\`/customer-stories/\${c.slug}\`} className="card border p-4 block hover:shadow-lg">
            <h3 className="font-bold text-lg">{c.title}</h3>
            <p className="text-gray-600 text-sm mt-2">{c.customerFields.industrySector}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(pagesPath, 'page.tsx'), listContent);

const slugPath = path.join(pagesPath, '[slug]');
fs.mkdirSync(slugPath, { recursive: true });

const detailContent = `import { getCustomers, getCustomerBySlug } from '@/lib/wp-graphql';
import CustomerStoryComp from '@/components/customers/CustomerStory';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const items = await getCustomers();
  return items.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = await getCustomerBySlug(params.slug);
  return {
    title: \`\${c.title} - Customer Story\`,
    description: c.customerFields.industrySector
  };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const c = await getCustomerBySlug(params.slug);
  return <CustomerStoryComp customer={c} />;
}
`;
fs.writeFileSync(path.join(slugPath, 'page.tsx'), detailContent);

console.log("Customers generated!");
