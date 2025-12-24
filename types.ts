
export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
  avatarColor: string;
  rank?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Review' | 'News' | 'Hardware' | 'Esports';
  author: string;
  date: string;
  image: string;
  tags: string[];
  comments: Comment[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AIScoutResult {
  content: string;
  sources: GroundingSource[];
}

export type Page = 'home' | 'post' | 'ai-scout';
