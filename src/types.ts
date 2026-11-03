export type UserRole = 'Guest' | 'User';
export type AdminRole = 'Super Admin' | 'Admin';

export interface Creator {
  name: string;
  handle: string;
  avatar: string;
  link?: string;
}

export type ReferenceFormat = 'Carousel' | 'Single Post' | 'Story' | 'Reel / Motion';

export type ReferenceCategory = 
  | 'Skincare & Beauty'
  | 'Finance'
  | 'F&B'
  | 'Tech'
  | 'Fashion & Lifestyle'
  | 'Home & Living'
  | 'Education'
  | 'Esport'
  | 'Services'
  | 'Creative Agency'
  | 'Organisation'
  | 'Sport'
  | 'Transportation'
  | 'Artificial Intelligence'
  | 'Health & Fitness'
  | 'Travel & Transportation'
  | 'AI'
  | 'Business';

export type ReferenceIndustry = ReferenceCategory;

export interface Brand {
  name: string;
  category: ReferenceCategory;
  logoText?: string;
  logoBg?: string;
  logoTextColor?: string;
  logoUrl?: string;
  website?: string;
}

export interface ReferenceItem {
  id: string;
  title: string;
  screenName?: string; // Mobbin caption action/screen name, e.g. "Feature Info", "Acknowledgement & Success", "Onboarding"
  platform?: 'iOS' | 'Web';
  screenCategory?: string; // 'Categories' | 'Screens' | 'UI Elements' | 'Flows'
  brand: Brand;
  creator: Creator;
  coverImage: string;
  images: string[]; // multi-slide carousel images
  format: ReferenceFormat;
  industry: ReferenceCategory;
  category: ReferenceCategory;
  style: string[]; // e.g. ['Minimalist', 'Clean Typography', 'Dark Mode']
  colors: string[]; // e.g. ['#0F172A', '#38BDF8', '#F8FAFC']
  fonts?: string[]; // e.g. ['Inter', 'Neue Haas Grotesk']
  status: 'approved' | 'pending' | 'rejected';
  isFeatured?: boolean;
  isNew?: boolean;
  slideCount?: number;
  viewsCount?: number;
  likesCount?: number;
  createdAt: string;
}

export interface Collection {
  id: string;
  title: string;
  description?: string;
  isDefault?: boolean; // true for "All Saved References" (locked against deletion)
  isPrivate: boolean;
  referenceIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface FeedSlot {
  index: number; // 0 to 11
  mediaId?: string; // pointer to IndexedDB blob
  objectUrl?: string; // ephemeral Object URL
  caption?: string;
  aspectRatio?: '1:1' | '4:5';
}

export interface UserProfile {
  name: string;
  handle: string;
  email: string;
  avatar: string;
  bio?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  actionLabel?: string;
  onAction?: () => void;
}
