import { Career, CustomerStory, ReleaseNote } from './types';

const WP_GRAPHQL_URL = process.env.WP_GRAPHQL_URL || 'https://beta.radius-ois.ai';

export async function wpQuery<T>(query: string, variables: Record<string, unknown> = {}, revalidate: number = 3600): Promise<T> {
  const response = await fetch(`${WP_GRAPHQL_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate, tags: ['wp-content'] },
  });

  if (!response.ok) {
    throw new Error(`WPGraphQL Error: Failed to fetch - ${response.status} ${response.statusText}`);
  }

  const json = await response.json();
  if (json.errors) {
    throw new Error(`WPGraphQL Error: ${json.errors.map((e: any) => e.message).join(', ')}`);
  }

  return json.data;
}

export async function getCareers(revalidate: number = 3600): Promise<Career[]> {
  const query = `
    query {
      careers(first: 100, where: { status: PUBLISH }) {
        nodes {
          id
          databaseId
          slug
          title
          careerFields {
            jobTitle
            jobType
            location
            experience
            jd
          }
        }
      }
    }
  `;
  const data = await wpQuery<{ careers: { nodes: Career[] } }>(query, {}, revalidate);
  return data.careers.nodes;
}

export async function getCareerBySlug(slug: string, revalidate: number = 3600): Promise<Career> {
  const query = `
    query($id: ID!) {
      career(id: $id, idType: SLUG) {
        id
        databaseId
        slug
        title
        careerFields {
          jobTitle
          jobType
          location
          experience
          jd
        }
      }
    }
  `;
  const data = await wpQuery<{ career: Career }>(query, { id: slug }, revalidate);
  if (!data.career) {
    throw new Error(`Career not found for slug: ${slug}`);
  }
  return data.career;
}

export async function getCustomers(revalidate: number = 3600): Promise<CustomerStory[]> {
  const query = `
    query {
      customers(first: 100, where: { status: PUBLISH }) {
        nodes {
          id
          databaseId
          slug
          title
          customerFields {
            clientLogo { sourceUrl altText width height }
            heroImage { sourceUrl altText width height }
            industrySector
            challenges
            keyFeatures
            testimonial
            testimonialName
            testimonialDescription
            customerPhoto { sourceUrl altText }
            theOpportunity
            theStrategy
            theOutcome
            theStrategyImage { sourceUrl altText }
            firstBoxText
            firstBoxIcon { sourceUrl }
            firstBoxNumber
            secondBoxText
            secondBoxIcon { sourceUrl }
            secondBoxNumber
            thirdBoxText
            thirdBoxIcon { sourceUrl }
            thirdBoxNumber
            headingTitle
            headingParagraph
            heroImageField { sourceUrl }
          }
        }
      }
    }
  `;
  const data = await wpQuery<{ customers: { nodes: CustomerStory[] } }>(query, {}, revalidate);
  return data.customers.nodes;
}

export async function getCustomerBySlug(slug: string, revalidate: number = 3600): Promise<CustomerStory> {
  const query = `
    query($id: ID!) {
      customer(id: $id, idType: SLUG) {
        id
        databaseId
        slug
        title
        customerFields {
          clientLogo { sourceUrl altText width height }
          heroImage { sourceUrl altText width height }
          industrySector
          challenges
          keyFeatures
          testimonial
          testimonialName
          testimonialDescription
          customerPhoto { sourceUrl altText }
          theOpportunity
          theStrategy
          theOutcome
          theStrategyImage { sourceUrl altText }
          firstBoxText
          firstBoxIcon { sourceUrl }
          firstBoxNumber
          secondBoxText
          secondBoxIcon { sourceUrl }
          secondBoxNumber
          thirdBoxText
          thirdBoxIcon { sourceUrl }
          thirdBoxNumber
          headingTitle
          headingParagraph
          heroImageField { sourceUrl }
        }
      }
    }
  `;
  const data = await wpQuery<{ customer: CustomerStory }>(query, { id: slug }, revalidate);
  if (!data.customer) {
    throw new Error(`Customer not found for slug: ${slug}`);
  }
  return data.customer;
}

export async function getReleaseNotes(revalidate: number = 3600): Promise<ReleaseNote[]> {
  const query = `
    query {
      releaseNotes(first: 50, where: { status: PUBLISH }) {
        nodes {
          id
          slug
          title
          releaseNoteFields {
            whatsNew
            whatsNewVisible
            enhancement
            enhancementVisible
            bugFixes
            bugFixesVisible
            userNotesImportant
            userNoteImportantVisible
            nextUpComing
            nextUpComingVisible
            learnMore
          }
        }
      }
    }
  `;
  const data = await wpQuery<{ releaseNotes: { nodes: ReleaseNote[] } }>(query, {}, revalidate);
  return data.releaseNotes.nodes;
}

// Additional functions requested by prompt
export async function getEvents(revalidate: number = 3600) {
  const query = `
    query {
      events(first: 50, where: { status: PUBLISH }) {
        nodes {
          id
          slug
          title
          eventFields {
            date
            registrationLink
          }
        }
      }
    }
  `;
  const data = await wpQuery<{ events: { nodes: any[] } }>(query, {}, revalidate);
  return data.events.nodes;
}

export async function getNewsroom(revalidate: number = 3600) {
  const query = `
    query {
      newsroom(first: 50, where: { status: PUBLISH }) {
        nodes {
          id
          slug
          title
          content
        }
      }
    }
  `;
  const data = await wpQuery<{ newsroom: { nodes: any[] } }>(query, {}, revalidate);
  return data.newsroom.nodes;
}
