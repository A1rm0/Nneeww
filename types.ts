
export interface VideoFile {
  id: string;
  file: File;
  previewUrl: string;
  status: 'pending' | 'processing' | 'ready' | 'scheduled' | 'published';
  caption: string;
  hashtags: string[];
  scheduledDate?: string;
}

export interface TikTokUser {
  id: string;
  username: string;
  avatar: string;
  connected: boolean;
  isVerified: boolean;
}

export enum AppRoute {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  UPLOADER = 'UPLOADER',
  SCHEDULE = 'SCHEDULE',
  SETTINGS = 'SETTINGS'
}
