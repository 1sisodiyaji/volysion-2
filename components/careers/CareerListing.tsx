import Link from 'next/link';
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
            <Link href={`/careers/${career.slug}`} className="btn-primary">
              View Role
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
