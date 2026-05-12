const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, 'components/careers');
fs.mkdirSync(basePath, { recursive: true });

const listingContent = `import Link from 'next/link';
import { Career } from '@/lib/types';

export default function CareerListing({ careers }: { careers: Career[] }) {
  return (
    <div className="career-listing grid gap-6 md:grid-cols-2">
      {careers.map(career => (
        <div key={career.id} className="career-card p-6 border rounded shadow-sm">
          <h3 className="text-xl font-bold">{career.title}</h3>
          <div className="mt-2 text-sm text-gray-600 flex gap-4">
            <span>{career.careerFields.jobType}</span>
            <span>{career.careerFields.location}</span>
            <span>{career.careerFields.experience}</span>
          </div>
          <div className="mt-4">
            <Link href={\`/careers/\${career.slug}\`} className="btn-primary">
              View Role
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
`;
fs.writeFileSync(path.join(basePath, 'CareerListing.tsx'), listingContent);

const detailContent = `import RichText from '@/components/shared/RichText';
import { Career } from '@/lib/types';

export default function CareerDetail({ career }: { career: Career }) {
  const ldJson = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": career.careerFields.jobTitle || career.title,
    "description": career.careerFields.jd,
    "datePosted": new Date().toISOString().split('T')[0],
    "employmentType": career.careerFields.jobType,
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": career.careerFields.location
      }
    }
  };

  return (
    <div className="career-detail container py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      <h1 className="text-4xl font-bold mb-4">{career.title}</h1>
      <div className="meta flex gap-4 mb-8">
        <span className="badge">{career.careerFields.jobType}</span>
        <span className="badge">{career.careerFields.location}</span>
        <span className="badge">{career.careerFields.experience}</span>
      </div>
      <div className="job-description">
        <RichText html={career.careerFields.jd} />
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(basePath, 'CareerDetail.tsx'), detailContent);

const pagesPath = path.join(__dirname, 'app/(marketing)/careers');
fs.mkdirSync(pagesPath, { recursive: true });

const pageListingContent = `import { getCareers } from '@/lib/wp-graphql';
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
`;
fs.writeFileSync(path.join(pagesPath, 'page.tsx'), pageListingContent);

const slugPath = path.join(pagesPath, '[slug]');
fs.mkdirSync(slugPath, { recursive: true });

const pageDetailContent = `import { getCareers, getCareerBySlug } from '@/lib/wp-graphql';
import CareerDetail from '@/components/careers/CareerDetail';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const careers = await getCareers();
  return careers.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const career = await getCareerBySlug(params.slug);
  return {
    title: \`\${career.title} - Careers Radius OIS\`,
    description: career.careerFields.jobTitle
  };
}

export default async function CareerPage({ params }: { params: { slug: string } }) {
  const career = await getCareerBySlug(params.slug);
  return <CareerDetail career={career} />;
}
`;
fs.writeFileSync(path.join(slugPath, 'page.tsx'), pageDetailContent);

console.log("Careers generated!");
