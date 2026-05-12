import { CustomerStory } from '@/lib/types';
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
            <blockquote className="text-xl italic mb-6">&quot;{fields.testimonial}&quot;</blockquote>
            <div className="font-bold">{fields.testimonialName}</div>
            <div className="text-gray-600">{fields.testimonialDescription}</div>
          </div>
        </section>
      )}
    </article>
  );
}
