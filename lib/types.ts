export interface WPPage {
  id: number
  slug: string
  title: { rendered: string }
  content: { rendered: string }
  modified: string
  yoast_head_json: YoastMeta
}

export interface YoastMeta {
  title: string
  description: string
  og_title: string
  og_description: string
  og_image: Array<{ url: string; width: number; height: number }>
  canonical: string
}

export interface WPPost extends WPPage {
  excerpt: { rendered: string }
  featured_media: number
  _embedded?: { 'wp:featuredmedia': Array<{ source_url: string }> }
}

export interface Career {
  id: string
  databaseId: number
  slug: string
  title: string
  careerFields: {
    jobTitle: string
    jobType: string
    location: string
    experience: string
    jd: string
  }
}

export interface CustomerStory {
  id: string
  databaseId: number
  slug: string
  title: string
  customerFields: {
    clientLogo: WPMediaItem
    heroImage: WPMediaItem
    industrySector: string
    challenges: string
    keyFeatures: string
    testimonial: string
    testimonialName: string
    testimonialDescription: string
    customerPhoto: WPMediaItem
    theOpportunity: string
    theStrategy: string
    theOutcome: string
    theStrategyImage: WPMediaItem
    firstBoxText: string
    firstBoxNumber: string
    firstBoxIcon: WPMediaItem
    secondBoxText: string
    secondBoxNumber: string
    secondBoxIcon: WPMediaItem
    thirdBoxText: string
    thirdBoxNumber: string
    thirdBoxIcon: WPMediaItem
    headingTitle: string
    headingParagraph: string
    heroImageField: WPMediaItem
  }
}

export interface ReleaseNote {
  id: string
  slug: string
  title: string
  releaseNoteFields: {
    whatsNew: string
    whatsNewVisible: boolean
    enhancement: string
    enhancementVisible: boolean
    bugFixes: string
    bugFixesVisible: boolean
    userNotesImportant: string
    userNoteImportantVisible: boolean
    nextUpComing: string
    nextUpComingVisible: boolean
    learnMore: string
  }
}

export interface WPMediaItem {
  sourceUrl: string
  altText: string
  width?: number
  height?: number
}

export interface MenuItem {
  id: number
  title: string
  url: string
  slug: string
  children?: MenuItem[]
  classes: string[]
}
