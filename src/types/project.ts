export type ProjectSection = {
  title: string;
  body?: string;
  steps?: string[];
  imageLayout?: "stack" | "gallery";
  images?: Array<{
    src: string;
    alt: string;
    width: number;
    height: number;
    label?: string;
    openable?: boolean;
    caption?: string;
  }>;
  points?: string[];
  subsections?: Array<{
    title: string;
    body: string;
    additionalBody?: string;
    points?: string[];
    steps?: string[];
    promptGroups?: Array<{
      title: string;
      points: string[];
    }>;
  }>;
  personas?: Array<{
    title: string;
    body: string;
  }>;
  impactPoints?: Array<{
    title: string;
    body: string;
  }>;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle?: string;
  category: string;
  year?: string;
  summary: string;
  tagline?: string;
  coverImage: string;
  coverAlt: string;
  mediaFit?: "cover" | "contain";
  coverFrameless?: boolean;
  video?: string;
  figmaUrl?: string;
  figmaAriaLabel?: string;
  prototypeLink?: {
    url: string;
    label: string;
    ariaLabel: string;
    icon: string;
    iconAlt: string;
  };
  githubLinks?: Array<{
    url: string;
    label: string;
    ariaLabel: string;
  }>;
  role: string;
  timeline: string;
  tools: string[];
  toolsLabel?: string;
  focus?: string;
  skills?: string[];
  sections: ProjectSection[];
  featured: boolean;
  homepagePriority?: number;
  homepageDetailPage?: boolean;
  numberOverview?: boolean;
  modalOnly?: boolean;
  overviewTitle?: string;
  overviewBody?: string;
  experienceType?: "internship" | "academic" | "personal";
  organisation?: string;
  contextLabel?: string;
};
