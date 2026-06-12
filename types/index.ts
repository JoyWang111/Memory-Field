export interface PhotoSeries {
  id: string;
  slug: string;
  title: string;
  coverImage?: string;
  description?: string;
  photos: Photo[];
  year: string;
  featured: boolean;
  status: "draft" | "published";
  likes: number;
  views: number;
  liked?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  src: string;
  title?: string;
  caption?: string;
}

export interface InspirationItem {
  id: string;
  title: string;
  image: string;
  category: "Photography" | "Cinema" | "Art" | "Design" | "Observation";
  tags: string[];
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Photographer {
  id: string;
  slug: string;
  name: string;
  avatar?: string;
  styleTags: string[];
  introduction?: string;
  myUnderstanding?: string;
  learningPoints: string[];
  referenceImages: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Reference {
  id: string;
  url: string;
  note: string;
}

export interface NotebookProject {
  id: string;
  slug: string;
  title: string;
  motivation?: string;
  observations?: string;
  references: Reference[];
  status: "drafting" | "in-progress" | "completed";
  publishStatus: "draft" | "published";
  visibility: "public" | "private";
  moodboard: string[];
  shootingPlan: string[];
  progress: ProgressEntry[];
  relatedSeries: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProgressEntry {
  id: string;
  date: string;
  note: string;
}

export interface SiteSettings {
  heroCoverImage?: string;
  thinkingTags: string[];
}

export interface GuestbookEntry {
  id: string;
  name?: string;
  message: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
}
