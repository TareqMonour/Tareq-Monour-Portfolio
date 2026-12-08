export type ResearchStatus = "ongoing" | "under-review" | "revision-submitted" | "submitted" | "accepted" | "published" | "manuscript-finalizing";
export type ResearchType = "journal" | "conference" | "preprint" | "manuscript" | "research-project";

export interface ResearchWork {
  id: string;
  slug?: string;
  title: string;
  shortTitle?: string;
  year: number;
  dateLabel?: string;
  type: ResearchType;
  status: ResearchStatus;
  category: string;
  secondaryCategories?: string[];
  authors?: string[];
  venue?: string;
  organization?: string;
  description: string;
  tags: string[];
  featured?: boolean;
  doiUrl?: string;
  paperUrl?: string;
  pdfUrl?: string;
  arxivUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  bibtex?: string;
}

export type ProjectStatus = "live" | "completed" | "research" | "archived";

export interface Project {
  id: string;
  slug?: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  status?: ProjectStatus;
  featured?: boolean;
  achievement?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  year?: number | string;
}

export type TimelineItem = {
  id?: string;
  period: string;
  title: string;
  org: string;
  track: "academic" | "industry" | "education";
  location?: string;
  summary: string;
  tags?: readonly string[];
};
