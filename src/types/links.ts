export type SocialPlatformId =
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'threads'
  | 'bluesky'
  | 'discord'
  | 'quora'
  | 'pinterest'
  | 'linkedin';

export interface SocialPlatform {
  id: SocialPlatformId;
  name: string;
  accentColor: string;
  domains: string[];
  placeholderUrl: string;
}

export interface SocialLink {
  id: string;
  userId: string;
  name: string;
  slug: string;
  platform: SocialPlatformId;
  destinationUrl: string;
  clicks: number;
  impressions: number;
  createdAt: string;
  lastClickedAt?: string;
}

export interface AnalyticsDayPoint {
  date: string;
  label: string;
  clicks: number;
  impressions: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: string;
  authProvider: 'local' | 'firebase';
}

export type AppView = 'landing' | 'login' | 'register' | 'dashboard' | 'redirect';
export type InfoModalType = 'about' | 'contact' | 'privacy' | null;
