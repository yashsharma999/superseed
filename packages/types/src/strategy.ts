// Strategy-related types
export interface MarketingStrategy {
  id: string;
  userId: string;
  title: string;
  description: string;
  targetAudience: TargetAudience;
  goals: Goal[];
  tactics: Tactic[];
  budget: Budget;
  timeline: Timeline;
  status: 'draft' | 'active' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export interface TargetAudience {
  demographics: Demographics;
  psychographics: Psychographics;
  behaviors: Behavior[];
}

export interface Demographics {
  ageRange: string;
  gender: string;
  location: string;
  income: string;
}

export interface Psychographics {
  interests: string[];
  values: string[];
  lifestyle: string;
}

export interface Behavior {
  type: string;
  description: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  target: number;
  metric: string;
  deadline: Date;
}

export interface Tactic {
  id: string;
  name: string;
  description: string;
  channels: string[];
  budget: number;
}

export interface Budget {
  total: number;
  allocated: Record<string, number>;
}

export interface Timeline {
  startDate: Date;
  endDate: Date;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  date: Date;
  completed: boolean;
}
