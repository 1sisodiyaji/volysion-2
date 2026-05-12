import RichText from '@/components/shared/RichText';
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
