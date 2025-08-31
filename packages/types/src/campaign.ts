// Campaign-related types
export interface Campaign {
  id: string;
  strategyId: string;
  name: string;
  type: 'social' | 'email' | 'content' | 'paid';
  objectives: string[];
  budget: number;
  startDate: Date;
  endDate: Date;
  status: 'draft' | 'active' | 'paused' | 'completed';
  metrics: CampaignMetrics;
  content: string[]; // Content IDs
}

export interface CampaignMetrics {
  impressions: number;
  clicks: number;
  conversions: number;
  cost: number;
  roi: number;
}
