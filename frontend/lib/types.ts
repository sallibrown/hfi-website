export interface HealthTopic {
  id: number;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  displayOrder: number;
}

export interface ArticleFaq {
  id: number;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface ArticleResource {
  id: number;
  title: string;
  fileUrl: string;
  fileType?: string;
}

export interface Article {
  id: number;
  topic: HealthTopic;
  slug: string;
  title: string;
  summary?: string;
  body: string;
  coverImageUrl?: string;
  videoUrl?: string;
  status: "DRAFT" | "IN_REVIEW" | "PUBLISHED";
  tags: string[];
  resources: ArticleResource[];
  faqs: ArticleFaq[];
  publishedAt?: string;
}

export interface MythFact {
  id: number;
  statement: string;
  isMyth: boolean;
  explanation: string;
  displayOrder: number;
}

export interface HfiEvent {
  id: number;
  slug: string;
  title: string;
  description: string;
  eventType?: string;
  startDatetime: string;
  endDatetime?: string;
  online: boolean;
  venueOrLink?: string;
  organizerName?: string;
  coverImageUrl?: string;
  capacity?: number;
  status: "UPCOMING" | "PAST" | "CANCELLED";
}

export interface SuccessStory {
  id: number;
  slug: string;
  title: string;
  narrative: string;
  photoUrl?: string;
  videoUrl?: string;
  programArea?: string;
  personType?: "BENEFICIARY" | "VOLUNTEER" | "PARTNER";
  published: boolean;
}

export interface HfiResource {
  id: number;
  title: string;
  description?: string;
  category?: string;
  language: string;
  fileUrl: string;
  fileFormat?: string;
  gated: boolean;
  downloadCount: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  summary?: string;
  body: string;
  coverImageUrl?: string;
  category?: string;
  readTimeMinutes?: number;
  tags: string[];
  publishedAt?: string;
}

export interface Partner {
  id: number;
  name: string;
  logoUrl?: string;
  description?: string;
  partnershipModel?: string;
  current: boolean;
  displayOrder: number;
}

export interface DonationProject {
  id: number;
  name: string;
  description?: string;
  generalFund: boolean;
  active: boolean;
}
