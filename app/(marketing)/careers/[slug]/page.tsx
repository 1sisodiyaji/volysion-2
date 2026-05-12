import { getCareers, getCareerBySlug } from '@/lib/wp-graphql';
import CareerDetail from '@/components/careers/CareerDetail';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const careers = await getCareers();
  return careers.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const career = await getCareerBySlug(params.slug);
  return {
    title: `${career.title} - Careers Radius OIS`,
    description: career.careerFields.jobTitle
  };
}

export default async function CareerPage({ params }: { params: { slug: string } }) {
  const career = await getCareerBySlug(params.slug);
  return <CareerDetail career={career} />;
}
