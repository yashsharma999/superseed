// Content-related types
export interface Content {
  id: string;
  campaignId?: string;
  title: string;
  type: 'blog' | 'social' | 'email' | 'video' | 'infographic';
  content: string;
  metadata: ContentMetadata;
  status: 'draft' | 'published' | 'archived';
  performance: ContentPerformance;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentMetadata {
  tags: string[];
  category: string;
  targetAudience: string[];
  channels: string[];
}

export interface ContentPerformance {
  views: number;
  engagement: number;
  shares: number;
  conversions: number;
}
