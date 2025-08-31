// User-related types
export interface UserProfile {
  clerkId: string;
  company: string;
  industry: string;
  businessSize: 'startup' | 'small' | 'medium' | 'enterprise';
  createdAt: Date;
  updatedAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  notifications: boolean;
  theme: 'light' | 'dark';
  language: string;
  timezone: string;
}

export interface Organization {
  id: string;
  name: string;
  members: OrganizationMember[];
}

export interface OrganizationMember {
  userId: string;
  role: 'admin' | 'editor' | 'viewer';
  joinedAt: Date;
}
