export type UserRole = 'Guest' | 'User';
export type AdminRole = 'Super Admin' | 'Contributor' | 'Admin';
export type BrandStatus = 'Draft' | 'Menunggu Review' | 'Disetujui' | 'Ditolak';

export type ReferenceItemStatus = 
  | 'Belum Dipilih' 
  | 'Draft' 
  | 'Menunggu Review' 
  | 'Disetujui' 
  | 'Ditolak' 
  | 'Diarsipkan' 
  | 'approved' 
  | 'pending' 
  | 'rejected';

export type ReferenceContentType = 'Grid' | 'Vertical';
export type ReferenceSourceType = 'Sync Instagram' | 'Manual';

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

export interface InstagramConnection {
  username: string;
  connectedAt: string;
  autoResyncEnabled: boolean;
  lastSyncAt?: string;
  nextSyncAt?: string;
}

export interface Brand {
  id?: string;
  name: string;
  description?: string;
  category: ReferenceCategory | string;
  logoText?: string;
  logoBg?: string;
  logoTextColor?: string;
  logoUrl?: string;
  website?: string;
  status?: BrandStatus;
  submittedBy?: string;
  submittedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
  instagramAccount?: InstagramConnection;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReferenceItem {
  id: string;
  title: string;
  screenName?: string; // Mobbin caption action/screen name
  platform?: 'iOS' | 'Web';
  screenCategory?: string;
  brandId?: string;
  brand: Brand;
  creator: Creator;
  coverImage: string;
  images: string[];
  format: ReferenceFormat;
  contentType?: ReferenceContentType;
  source?: ReferenceSourceType;
  sourceUrl?: string;
  industry: ReferenceCategory;
  category: ReferenceCategory;
  style: string[];
  colors: string[];
  fonts?: string[];
  status: ReferenceItemStatus;
  submittedBy?: string;
  submittedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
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
  isDefault?: boolean;
  isPrivate: boolean;
  referenceIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface FeedSlot {
  index: number;
  mediaId?: string;
  objectUrl?: string;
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
  status?: 'Aktif' | 'Nonaktif';
  submissionsCount?: number;
  lastActiveAt?: string;
  createdAt?: string;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  handle: string;
  avatar: string;
  status: 'Aktif' | 'Nonaktif';
  joinedAt: string;
  lastActiveAt?: string;
  collectionsCount: number;
  bookmarksCount: number;
}

export interface ActivityLog {
  id: string;
  actorName: string;
  actorRole: AdminRole;
  action: string;
  targetTitle: string;
  targetType: 'Brand' | 'Referensi' | 'Admin' | 'User' | 'Sync';
  timestamp: string;
  note?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}
