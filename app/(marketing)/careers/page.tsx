import { getCareers } from '@/lib/wp-graphql';
import CareerListing from '@/components/careers/CareerListing';

export const metadata = {
  title: 'Careers - Radius OIS',
  description: 'Join our team at Radius OIS',
};

export default async function CareersPage() {
  const careers = await getCareers();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Open Roles</h1>
      <CareerListing careers={careers} />
    </div>
  );
}
