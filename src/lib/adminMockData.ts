import { Brand, AdminUser, ManagedUser, ActivityLog, ReferenceItem } from '../types';
import { createLightGrayAsset } from './assetGenerator';

export const initialCategoriesList: string[] = [
  'Skincare & Beauty',
  'Finance',
  'F&B',
  'Tech',
  'Fashion & Lifestyle',
  'Home & Living',
  'Education',
  'Esport',
  'Services',
  'Creative Agency',
  'Organisation',
  'Sport',
  'Transportation',
  'Artificial Intelligence',
  'Health & Fitness',
  'Business'
];

export const initialBrandsList: Brand[] = [
  {
    id: 'brand-aestura',
    name: 'Aestura',
    description: 'Leading medical-grade derma cosmetic brand providing advanced skin barrier care solutions.',
    category: 'Skincare & Beauty',
    logoText: 'AE',
    logoBg: '#0284C7',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/clinique/ffffff',
    website: 'https://aestura.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-15T08:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-15T10:30:00Z',
    instagramAccount: {
      username: 'aestura_official',
      connectedAt: '2026-10-15T11:00:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-10-25T09:00:00Z',
      nextSyncAt: '2026-11-25T09:00:00Z'
    },
    createdAt: '2026-10-15T08:00:00Z',
    updatedAt: '2026-10-15T10:30:00Z'
  },
  {
    id: 'brand-fore',
    name: 'Fore Coffee',
    description: 'Specialty coffee chain passionate about crafting innovative espresso blends and high quality Arabica drinks.',
    category: 'F&B',
    logoText: 'FC',
    logoBg: '#059669',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/coffeescript/ffffff',
    website: 'https://fore.coffee',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-22T08:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-22T10:00:00Z',
    instagramAccount: {
      username: 'fore.coffee',
      connectedAt: '2026-10-22T10:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-11-01T08:00:00Z',
      nextSyncAt: '2026-12-01T08:00:00Z'
    },
    createdAt: '2026-10-22T08:00:00Z',
    updatedAt: '2026-10-22T10:00:00Z'
  },
  {
    id: 'brand-apple',
    name: 'Apple',
    category: 'Tech',
    logoText: 'AP',
    logoBg: '#000000',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/apple/ffffff',
    website: 'https://apple.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-12T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-12T11:00:00Z',
    instagramAccount: {
      username: 'apple',
      connectedAt: '2026-10-12T11:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-10-28T09:00:00Z',
      nextSyncAt: '2026-11-28T09:00:00Z'
    },
    createdAt: '2026-10-12T09:00:00Z',
    updatedAt: '2026-10-12T11:00:00Z'
  },
  {
    id: 'brand-nike',
    name: 'Nike',
    category: 'Sport',
    logoText: 'NK',
    logoBg: '#000000',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/nike/ffffff',
    website: 'https://nike.com',
    status: 'Disetujui',
    submittedBy: 'Jessica Chen (Contributor)',
    submittedAt: '2026-10-14T10:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-14T12:00:00Z',
    instagramAccount: {
      username: 'nike',
      connectedAt: '2026-10-14T12:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-10-30T10:00:00Z',
      nextSyncAt: '2026-11-30T10:00:00Z'
    },
    createdAt: '2026-10-14T10:00:00Z',
    updatedAt: '2026-10-14T12:00:00Z'
  },
  {
    id: 'brand-spotify',
    name: 'Spotify',
    category: 'Tech',
    logoText: 'SP',
    logoBg: '#1ED760',
    logoTextColor: '#000000',
    logoUrl: 'https://cdn.simpleicons.org/spotify/ffffff',
    website: 'https://spotify.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-16T08:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-16T10:00:00Z',
    instagramAccount: {
      username: 'spotify',
      connectedAt: '2026-10-16T10:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-11-02T08:00:00Z',
      nextSyncAt: '2026-12-02T08:00:00Z'
    },
    createdAt: '2026-10-16T08:00:00Z',
    updatedAt: '2026-10-16T10:00:00Z'
  },
  {
    id: 'brand-starbucks',
    name: 'Starbucks',
    category: 'F&B',
    logoText: 'SB',
    logoBg: '#006241',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/starbucks/ffffff',
    website: 'https://starbucks.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-19T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-19T11:00:00Z',
    instagramAccount: {
      username: 'starbucks',
      connectedAt: '2026-10-19T11:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-11-03T09:00:00Z',
      nextSyncAt: '2026-12-03T09:00:00Z'
    },
    createdAt: '2026-10-19T09:00:00Z',
    updatedAt: '2026-10-19T11:00:00Z'
  },
  {
    id: 'brand-linear',
    name: 'Linear',
    category: 'Tech',
    logoText: 'LN',
    logoBg: '#5E6AD2',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/linear/ffffff',
    website: 'https://linear.app',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-21T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-21T11:00:00Z',
    instagramAccount: {
      username: 'linear_app',
      connectedAt: '2026-10-21T11:30:00Z',
      autoResyncEnabled: true
    },
    createdAt: '2026-10-21T09:00:00Z',
    updatedAt: '2026-10-21T11:00:00Z'
  },
  {
    id: 'brand-monzo',
    name: 'Monzo',
    category: 'Finance',
    logoText: 'MZ',
    logoBg: '#14233C',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/monzo/ff4f40',
    website: 'https://monzo.com',
    status: 'Disetujui',
    submittedBy: 'Jessica Chen (Contributor)',
    submittedAt: '2026-10-23T11:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-23T14:00:00Z',
    instagramAccount: {
      username: 'monzo',
      connectedAt: '2026-10-23T15:00:00Z',
      autoResyncEnabled: true
    },
    createdAt: '2026-10-23T11:00:00Z',
    updatedAt: '2026-10-23T14:00:00Z'
  },
  {
    id: 'brand-ikea',
    name: 'IKEA',
    category: 'Home & Living',
    logoText: 'IK',
    logoBg: '#0058A3',
    logoTextColor: '#FFDA1A',
    logoUrl: 'https://cdn.simpleicons.org/ikea/ffda1a',
    website: 'https://ikea.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-24T08:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-24T10:00:00Z',
    instagramAccount: {
      username: 'ikea',
      connectedAt: '2026-10-24T10:30:00Z',
      autoResyncEnabled: true
    },
    createdAt: '2026-10-24T08:00:00Z',
    updatedAt: '2026-10-24T10:00:00Z'
  },
  {
    id: 'brand-somethinc',
    name: 'Somethinc Beauty',
    category: 'Skincare & Beauty',
    logoText: 'ST',
    logoBg: '#8B5CF6',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/dior/ffffff',
    website: 'https://somethinc.com',
    status: 'Menunggu Review',
    submittedBy: 'Jessica Chen (Contributor)',
    submittedAt: '2026-11-04T09:15:00Z',
    createdAt: '2026-11-04T09:00:00Z',
    updatedAt: '2026-11-04T09:15:00Z'
  },
  {
    id: 'brand-lumina',
    name: 'Lumina Eyewear',
    category: 'Fashion & Lifestyle',
    logoText: 'LE',
    logoBg: '#1E293B',
    logoTextColor: '#F8FAFC',
    logoUrl: 'https://cdn.simpleicons.org/rayban/ffffff',
    website: 'https://luminaeyewear.com',
    status: 'Draft',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-04T16:00:00Z',
    createdAt: '2026-11-04T16:00:00Z',
    updatedAt: '2026-11-04T16:00:00Z'
  },
  {
    id: 'brand-urban-sneakers',
    name: 'Urban Sneakers ID',
    category: 'Fashion & Lifestyle',
    logoText: 'US',
    logoBg: '#DC2626',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/nike/ffffff',
    website: 'https://urbansneakers.id',
    status: 'Ditolak',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-01T10:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-11-01T15:00:00Z',
    reviewNote: 'Logo resolution is too low and blurry. Please upload transparent vector logo at min 500x500px.',
    createdAt: '2026-11-01T09:30:00Z',
    updatedAt: '2026-11-01T15:00:00Z'
  },
  {
    id: 'brand-torriden',
    name: 'Torriden',
    category: 'Skincare & Beauty',
    logoText: 'TR',
    logoBg: '#38BDF8',
    logoTextColor: '#0F172A',
    logoUrl: 'https://cdn.simpleicons.org/sephora/ffffff',
    website: 'https://torriden.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-18T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-18T11:00:00Z',
    instagramAccount: {
      username: 'torriden_official',
      connectedAt: '2026-10-18T11:30:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-10-31T09:30:00Z',
      nextSyncAt: '2026-11-30T09:30:00Z'
    },
    createdAt: '2026-10-18T09:00:00Z',
    updatedAt: '2026-10-18T11:00:00Z'
  },
  {
    id: 'brand-scarlett',
    name: 'SCARLETT',
    category: 'Skincare & Beauty',
    logoText: 'SC',
    logoBg: '#EC4899',
    logoTextColor: '#FFFFFF',
    logoUrl: 'https://cdn.simpleicons.org/chanel/ffffff',
    website: 'https://scarlettwhitening.com',
    status: 'Disetujui',
    submittedBy: 'Jessica Chen (Contributor)',
    submittedAt: '2026-10-20T10:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-20T13:00:00Z',
    instagramAccount: {
      username: 'scarlett_whitening',
      connectedAt: '2026-10-20T14:00:00Z',
      autoResyncEnabled: false
    },
    createdAt: '2026-10-20T10:00:00Z',
    updatedAt: '2026-10-20T13:00:00Z'
  },
  {
    id: 'brand-jago',
    name: 'Bank Jago',
    category: 'Finance',
    logoText: 'BJ',
    logoBg: '#F59E0B',
    logoTextColor: '#0F172A',
    logoUrl: 'https://cdn.simpleicons.org/revolut/ffffff',
    website: 'https://jago.com',
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-23T11:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-23T14:00:00Z',
    instagramAccount: {
      username: 'jadijago',
      connectedAt: '2026-10-23T15:00:00Z',
      autoResyncEnabled: true,
      lastSyncAt: '2026-10-29T10:00:00Z',
      nextSyncAt: '2026-11-29T10:00:00Z'
    },
    createdAt: '2026-10-23T11:00:00Z',
    updatedAt: '2026-10-23T14:00:00Z'
  },
  {
    id: 'brand-kopi-nusantara',
    name: 'Studio Kopi Nusantara',
    category: 'F&B',
    logoText: 'SK',
    logoBg: '#78350F',
    logoTextColor: '#FEF3C7',
    logoUrl: 'https://cdn.simpleicons.org/nespresso/ffffff',
    status: 'Menunggu Review',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-03T14:20:00Z',
    createdAt: '2026-11-03T14:00:00Z',
    updatedAt: '2026-11-03T14:20:00Z'
  }
];

export const initialAdminUsersList: AdminUser[] = [
  {
    id: 'admin-super',
    name: 'Sarah Connor',
    email: 'superadmin@referency.design',
    role: 'Super Admin',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    submissionsCount: 18,
    lastActiveAt: '2026-11-05T01:10:00Z',
    createdAt: '2026-09-01T10:00:00Z'
  },
  {
    id: 'admin-curator',
    name: 'David Miller',
    email: 'curator@referency.design',
    role: 'Contributor',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    submissionsCount: 42,
    lastActiveAt: '2026-11-04T23:45:00Z',
    createdAt: '2026-09-10T14:30:00Z'
  },
  {
    id: 'admin-jessica',
    name: 'Jessica Chen',
    email: 'jessica@referency.design',
    role: 'Contributor',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    submissionsCount: 29,
    lastActiveAt: '2026-11-04T16:20:00Z',
    createdAt: '2026-10-01T08:15:00Z'
  },
  {
    id: 'admin-ronald',
    name: 'Ronald Davies',
    email: 'ronald@referency.design',
    role: 'Contributor',
    status: 'Nonaktif',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    submissionsCount: 5,
    lastActiveAt: '2026-10-20T10:00:00Z',
    createdAt: '2026-09-15T11:00:00Z'
  }
];

export const initialManagedUsersList: ManagedUser[] = [
  // 1. Highly Active (< 24 hours)
  {
    id: 'usr-alex',
    name: 'Alex Creative',
    email: 'alex@referency.design',
    handle: '@alexcreates',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-01T10:00:00Z',
    lastActiveAt: '2026-11-04T21:30:00Z',
    collectionsCount: 4,
    bookmarksCount: 32
  },
  {
    id: 'usr-maya',
    name: 'Maya Indah',
    email: 'maya@designstudio.id',
    handle: '@mayaindah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-12T14:20:00Z',
    lastActiveAt: '2026-11-05T01:45:00Z',
    collectionsCount: 7,
    bookmarksCount: 89
  },
  {
    id: 'usr-kevin',
    name: 'Kevin Sanjaya',
    email: 'kevin@studioflow.io',
    handle: '@kevinsanjaya',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-14T11:00:00Z',
    lastActiveAt: '2026-11-04T19:00:00Z',
    collectionsCount: 5,
    bookmarksCount: 41
  },
  {
    id: 'usr-nadia',
    name: 'Nadia Putri',
    email: 'nadia@creativehub.co',
    handle: '@nadiaputri',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-15T09:30:00Z',
    lastActiveAt: '2026-11-04T12:00:00Z',
    collectionsCount: 3,
    bookmarksCount: 28
  },

  // 2. Active within 7 Days (2-6 days ago)
  {
    id: 'usr-farhan',
    name: 'Farhan Rizky',
    email: 'farhan@creativeagency.co',
    handle: '@farhanriz',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-18T09:40:00Z',
    lastActiveAt: '2026-11-03T11:20:00Z',
    collectionsCount: 2,
    bookmarksCount: 15
  },
  {
    id: 'usr-dimas',
    name: 'Dimas Aditya',
    email: 'dimas@uxcorner.id',
    handle: '@dimasaditya',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-05T13:10:00Z',
    lastActiveAt: '2026-11-02T15:00:00Z',
    collectionsCount: 6,
    bookmarksCount: 54
  },
  {
    id: 'usr-rachel',
    name: 'Rachel Tan',
    email: 'rachel@visualmind.sg',
    handle: '@racheltan',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-09-29T10:15:00Z',
    lastActiveAt: '2026-11-01T10:30:00Z',
    collectionsCount: 8,
    bookmarksCount: 72
  },
  {
    id: 'usr-budi',
    name: 'Budi Santoso',
    email: 'budi@techbrand.id',
    handle: '@budisantoso',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-08T16:00:00Z',
    lastActiveAt: '2026-10-31T09:00:00Z',
    collectionsCount: 1,
    bookmarksCount: 19
  },

  // 3. Inactive 7-13 Days (Haven't returned for 7+ days)
  {
    id: 'usr-linda',
    name: 'Linda Kusuma',
    email: 'linda@brandlab.io',
    handle: '@lindakusuma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    status: 'Nonaktif',
    joinedAt: '2026-10-25T16:15:00Z',
    lastActiveAt: '2026-10-28T08:00:00Z',
    collectionsCount: 0,
    bookmarksCount: 3
  },
  {
    id: 'usr-tariq',
    name: 'Tariq Halim',
    email: 'tariq@arabiancraft.ae',
    handle: '@tariqhalim',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-10-02T10:00:00Z',
    lastActiveAt: '2026-10-26T14:00:00Z',
    collectionsCount: 3,
    bookmarksCount: 22
  },
  {
    id: 'usr-siska',
    name: 'Siska Wardani',
    email: 'siska@wardanidesign.com',
    handle: '@siskawardani',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-09-20T08:00:00Z',
    lastActiveAt: '2026-10-24T11:15:00Z',
    collectionsCount: 4,
    bookmarksCount: 35
  },

  // 4. Inactive 14-29 Days (Haven't returned for 14+ days)
  {
    id: 'usr-daniel',
    name: 'Daniel Pratama',
    email: 'daniel@pratamastudio.com',
    handle: '@danielpratama',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-09-18T14:00:00Z',
    lastActiveAt: '2026-10-20T16:00:00Z',
    collectionsCount: 2,
    bookmarksCount: 18
  },
  {
    id: 'usr-chloe',
    name: 'Chloe Wong',
    email: 'chloe@wongcreative.hk',
    handle: '@chloewong',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-09-10T12:00:00Z',
    lastActiveAt: '2026-10-15T09:30:00Z',
    collectionsCount: 5,
    bookmarksCount: 47
  },
  {
    id: 'usr-reza',
    name: 'Reza Rahadian',
    email: 'reza@filmmaker.id',
    handle: '@rezarahadian',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=80',
    status: 'Aktif',
    joinedAt: '2026-09-05T09:00:00Z',
    lastActiveAt: '2026-10-10T12:00:00Z',
    collectionsCount: 1,
    bookmarksCount: 8
  },

  // 5. Inactive 30+ Days (Dormant / Churned > 30 days)
  {
    id: 'usr-marcus',
    name: 'Marcus Aurel',
    email: 'marcus@ancientcraft.it',
    handle: '@marcusaurel',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    status: 'Nonaktif',
    joinedAt: '2026-08-15T11:00:00Z',
    lastActiveAt: '2026-09-28T10:00:00Z',
    collectionsCount: 0,
    bookmarksCount: 5
  },
  {
    id: 'usr-jessica-a',
    name: 'Jessica Alba',
    email: 'jessica@purelifestyle.com',
    handle: '@jessicaalba',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    status: 'Nonaktif',
    joinedAt: '2026-08-01T10:00:00Z',
    lastActiveAt: '2026-09-15T08:00:00Z',
    collectionsCount: 2,
    bookmarksCount: 12
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'act-1',
    actorName: 'David Miller',
    actorRole: 'Contributor',
    action: 'Mengajukan Brand untuk review',
    targetTitle: 'Studio Kopi Nusantara',
    targetType: 'Brand',
    timestamp: '2026-11-03T14:20:00Z'
  },
  {
    id: 'act-2',
    actorName: 'Sarah Connor',
    actorRole: 'Super Admin',
    action: 'Menyetujui Brand',
    targetTitle: 'Bank Jago',
    targetType: 'Brand',
    timestamp: '2026-10-23T14:00:00Z'
  },
  {
    id: 'act-3',
    actorName: 'David Miller',
    actorRole: 'Contributor',
    action: 'Melakukan Sync Akun Instagram',
    targetTitle: '@fore.coffee',
    targetType: 'Sync',
    timestamp: '2026-11-01T08:00:00Z'
  },
  {
    id: 'act-4',
    actorName: 'Sarah Connor',
    actorRole: 'Super Admin',
    action: 'Menolak Brand',
    targetTitle: 'Urban Sneakers ID',
    targetType: 'Brand',
    timestamp: '2026-11-01T15:00:00Z',
    note: 'Logo buram dan resolusi rendah'
  },
  {
    id: 'act-5',
    actorName: 'Jessica Chen',
    actorRole: 'Contributor',
    action: 'Mengajukan 4 Referensi Sync',
    targetTitle: 'Aestura Atobarrier Campaign',
    targetType: 'Referensi',
    timestamp: '2026-11-02T11:30:00Z'
  }
];

export const initialAdminReferencesList: ReferenceItem[] = [
  // Approved items for brand-aestura
  {
    id: 'admin-ref-aestura-1',
    brandId: 'brand-aestura',
    title: `Kulit kering dan sensitif sering kali menjadi tanda bahwa skin barrier kamu sedang membutuhkan perlindungan ekstra. Dengan teknologi DermaON® yang dipatenkan, Aestura Atobarrier 365 Cream hadir dengan kapsul ceramide padat yang menyerupai struktur lipid alami kulit manusia.

Formulanya dirancang khusus oleh dermatologis untuk memberikan kelembapan intensif hingga 120 jam sejak pemakaian pertama. Teksturnya yang lembut mudah meresap tanpa rasa lengket, menenangkan kemerahan sekaligus memperkuat lapisan pelindung kulit dari paparan polusi harian.

Sudah siap merasakan perubahan nyata pada kelembapan kulitmu minggu ini? Dapatkan rangkaian lengkap Atobarrier 365 sekarang melalui official store kami.\n\n#Aestura #Atobarrier365 #SkinBarrierCare #DermaSkincare #HealthySkinJourney`,
    brand: initialBrandsList[0],
    creator: {
      name: 'Aestura Studio',
      handle: 'aestura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Aestura', 'Atobarrier 365', 1, 4),
    images: [
      createLightGrayAsset('Aestura', 'Cover', 1, 4),
      createLightGrayAsset('Aestura', 'Ingredients', 2, 4),
      createLightGrayAsset('Aestura', 'Routine', 3, 4),
      createLightGrayAsset('Aestura', 'CTA', 4, 4),
    ],
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/aestura_atobarrier_1',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Minimalist', 'Editorial Typography', 'Clean Layout'],
    colors: ['#0284C7', '#F0F9FF', '#0F172A'],
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-15T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-15T11:00:00Z',
    createdAt: '2026-10-15T09:00:00Z'
  },
  {
    id: 'admin-ref-aestura-story',
    brandId: 'brand-aestura',
    title: `Rahasia tampilan glass skin yang sehat dimulai dari hidrasi berlapis di pagi hari. Lihat bagaimana Hydro Essence kami bekerja mengunci kelembapan hanya dalam 3 detik setelah diaplikasikan ke wajah.

Diperkaya dengan kompleks asam amino dan mineral esensial yang langsung meresap hingga ke lapisan epidermis terdalam. Cocok digunakan sebelum makeup agar tampilan complexion lebih menyatu dan bebas crack sepanjang hari.

Swipe up atau klik link di bio untuk klaim voucher spesial bundling Hydration Glow edisi bulan ini!\n\n#AesturaOfficial #HydrationGlow #MorningSkincareRoutine #VerticalReels`,
    brand: initialBrandsList[0],
    creator: {
      name: 'Aestura Studio',
      handle: 'aestura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Aestura', 'Hydration Story', 1, 1),
    images: [createLightGrayAsset('Aestura', 'Hydration Story', 1, 1)],
    format: 'Reel / Motion',
    contentType: 'Vertical',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/aestura_story_1',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Story Aesthetic', 'Vertical Layout'],
    colors: ['#0284C7', '#FFFFFF'],
    status: 'Disetujui',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-18T10:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-18T12:00:00Z',
    createdAt: '2026-10-18T10:00:00Z'
  },
  // Pending review items
  {
    id: 'admin-ref-pending-1',
    brandId: 'brand-aestura',
    title: `Tahukah kamu bahwa perubahan suhu ekstrem dari ruangan ber-AC ke luar ruangan dapat mengikis lipid alami kulit hingga 40% lebih cepat? Itulah mengapa Aestura mengembangkan inovasi Triple-Lipid Complex dalam setiap tetes Atobarrier Hydro Soothing Cream.

Melalui uji klinis terhadap 150 partisipan dengan kondisi kulit sensitif, 96% merasakan kulit terasa lebih tenang dan kenyal hanya dalam 7 hari pemakaian rutin pagi dan malam. Tanpa pewangi buatan, tanpa paraben, dan telah lulus uji hipoalergenik.

Simpan postingan ini sebagai panduan perawatan skin barrier harianmu dan bagikan pengalamanmu di kolom komentar!\n\n#AesturaBarrierScience #ClinicalSkincare #SoothingCream #SensitiveSkinSolution`,
    brand: initialBrandsList[0],
    creator: {
      name: 'Aestura Studio',
      handle: 'aestura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80'],
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/aestura_sample_1',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Clinical', 'Clean Typography', 'Minimalist'],
    colors: ['#0284C7', '#F0F9FF'],
    status: 'Menunggu Review',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-03T10:00:00Z',
    createdAt: '2026-11-03T10:00:00Z'
  },
  {
    id: 'admin-ref-aestura-rejected-1',
    brandId: 'brand-aestura',
    title: `Kilau sehat alami tanpa rasa berminyak kini bukan lagi sekadar impian. Rangkaian Aestura Cica-Relief Serum memadukan ekstrak Centella Asiatica murni dengan Niacinamide 5% untuk merawat pori-pori sekaligus meredakan iritasi ringan.

Gunakan 2-3 tetes setiap malam setelah penggunaan toner untuk membantu proses regenerasi sel kulit selama kamu tidur. Keesokan paginya, kulit tampak lebih cerah merata dan siap menghadapi aktivitas padat.

Tersedia dalam kemasan travel-size maupun full-size di seluruh gerai mitra resmi kami.\n\n#AesturaCica #NightRoutine #CentellaSerum #DermaCare`,
    brand: initialBrandsList[0],
    creator: {
      name: 'Aestura Studio',
      handle: 'aestura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'],
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/aestura_cica_rejected',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Clinical', 'Product Shot'],
    colors: ['#0284C7', '#E2E8F0'],
    status: 'Ditolak',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-01T10:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-11-01T14:00:00Z',
    reviewNote: 'Komposisi visual kurang merepresentasikan guideline kurasi editorial.',
    createdAt: '2026-11-01T10:00:00Z'
  },
  {
    id: 'admin-ref-pending-2',
    brandId: 'brand-fore',
    title: `Perpaduan sempurna antara gurihnya sea salt cream yang lembut dengan manisnya butterscotch karamel kini hadir kembali dalam menu musiman favoritmu: Butterscotch Sea Salt Latte.

Disangrai langsung dari biji kopi Arabika pilihan pegunungan Nusantara, setiap tegukan menghadirkan aroma smokey karamel yang hangat dan tekstur creamy yang memanjakan lidah. Sangat cocok menemani waktu produktifmu di siang hari maupun santai sore bersama teman.

Pesan sekarang melalui aplikasi Fore Coffee dan nikmati promo spesial potongan 30% untuk pembelian cup kedua hari ini!\n\n#ForeCoffee #GrindTheEssentials #ButterscotchSeaSalt #CoffeeLifestyle`,
    brand: initialBrandsList[1],
    creator: {
      name: 'Fore Coffee Media',
      handle: 'fore.coffee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80'],
    format: 'Reel / Motion',
    contentType: 'Vertical',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/fore_butterscotch_reel',
    category: 'F&B',
    industry: 'F&B',
    style: ['Motion Graphics', 'Warm Tones', 'Lifestyle'],
    colors: ['#059669', '#FDFBF7'],
    status: 'Menunggu Review',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-04T08:30:00Z',
    createdAt: '2026-11-04T08:30:00Z'
  },
  // In Review items from Fore Coffee
  {
    id: 'admin-ref-unselected-1',
    brandId: 'brand-fore',
    title: `Sudut pagi yang tenang dengan pencahayaan alami selalu punya cara tersendiri untuk membangkitkan inspirasi baru. Setiap gerai Fore Coffee dirancang dengan sentuhan material kayu hangat dan tanaman hijau agar kamu merasa nyaman bekerja maupun berbincang.

Sambil menikmati secangkir Classic Latte hangat dan croissant panggang yang baru keluar dari oven, biarkan ritme pagimu dimulai dengan lebih fokus dan penuh energi positif.

Gerai Fore Coffee mana yang jadi tempat favoritmu untuk memulai hari? Ceritakan di kolom komentar di bawah!\n\n#ForeCoffee #MorningCorner #CafeAesthetic #WorkspaceInspiration`,
    brand: initialBrandsList[1],
    creator: {
      name: 'Fore Coffee Media',
      handle: 'fore.coffee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80'],
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/fore_interior_corner',
    category: 'F&B',
    industry: 'F&B',
    style: ['Minimalist Interior', 'Coffee Culture'],
    colors: ['#059669', '#FFFFFF'],
    status: 'Menunggu Review',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-02T14:00:00Z',
    createdAt: '2026-11-02T14:00:00Z'
  },
  {
    id: 'admin-ref-unselected-2',
    brandId: 'brand-fore',
    title: `Dari tangan petani kopi lokal terbaik di Aceh Gayo, Toraja, hingga Jawa Barat, setiap biji kopi Fore melewati proses kurasi dan roasting yang presisi untuk menjaga konsistensi karakter rasa di setiap cangkirnya.

Di balik layar roastery kami pagi ini, tim Q-Grader memastikan profil medium-dark roast mengeluarkan notes cokelat hitam, kacang panggang, dan keasaman buah yang seimbang sempurna saat diekstraksi menjadi espresso.

Tonton video lengkap perjalanan biji kopi kami dan temukan varian single origin favoritmu di gerai terdekat.\n\n#ForeRoastery #IndonesianCoffee #SpecialtyArabica #BehindTheCup`,
    brand: initialBrandsList[1],
    creator: {
      name: 'Fore Coffee Media',
      handle: 'fore.coffee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'],
    format: 'Reel / Motion',
    contentType: 'Vertical',
    source: 'Sync Instagram',
    sourceUrl: 'https://instagram.com/p/fore_roastery_story',
    category: 'F&B',
    industry: 'F&B',
    style: ['Story Template', 'Coffee Beans'],
    colors: ['#059669', '#78350F'],
    status: 'Menunggu Review',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-11-02T15:30:00Z',
    createdAt: '2026-11-02T15:30:00Z'
  },
  // Rejected item
  {
    id: 'admin-ref-rejected-1',
    brandId: 'brand-jago',
    title: `Momen nongkrong dan makan malam bareng sahabat seharusnya seru tanpa perlu pusing hitung-hitungan split bill di akhir acara. Dengan fitur Kantong Bersama di aplikasi Bank Jago, semua anggota bisa patungan dan memantau pengeluaran secara real-time dan transparan.

Cukup undang teman-temanmu ke dalam satu Kantong, tentukan target bujet kulineran atau liburan, dan setiap transaksi akan tercatat otomatis lengkap dengan rincian kategorinya.

Yuk, buat Kantong Bersama pertamamu sekarang dan rasakan mudahnya kelola keuangan bareng orang-orang terdekat!\n\n#BankJago #JadiJago #KantongBersama #SmartFinance`,
    brand: initialBrandsList[13],
    creator: {
      name: 'Jago Design',
      handle: 'jadijago',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    images: ['https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80'],
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Manual',
    category: 'Finance',
    industry: 'Finance',
    style: ['Finance', 'Clean Layout'],
    colors: ['#F59E0B', '#1E293B'],
    status: 'Ditolak',
    submittedBy: 'David Miller (Contributor)',
    submittedAt: '2026-10-30T09:00:00Z',
    reviewedBy: 'Sarah Connor (Super Admin)',
    reviewedAt: '2026-10-30T11:00:00Z',
    reviewNote: 'Font pada slide 2 terlalu kecil dan tidak terbaca jelas di mobile viewport.',
    createdAt: '2026-10-30T09:00:00Z'
  }
];

// Helper to generate simulated Instagram posts for curation
export function generateMockInstagramPosts(
  brand: Brand,
  username: string,
  count = 8
): ReferenceItem[] {
  const brandName = brand.name;
  const isBeauty = brand.category.toLowerCase().includes('skin') || brand.category.toLowerCase().includes('beauty');
  const isCoffee = brand.category.toLowerCase().includes('f&b') || brandName.toLowerCase().includes('coffee') || brandName.toLowerCase().includes('kopi');
  
  const sampleCaptions = isCoffee
    ? [
        `Setiap biji kopi yang kami seduh pagi ini berasal dari perkebunan dataran tinggi yang dipetik secara selektif oleh petani lokal mitra ${brandName}. Proses sangrai medium-roast kami menjaga keseimbangan rasa manis karamel alami dan keasaman buah yang segar.

Nikmati aroma khas kopi segar yang baru digiling di seluruh gerai ${brandName}, baik untuk menemani waktu kerja maupun momen santai sore hari bersama sahabat terdekatmu.

Kunjungi gerai terdekat atau pesan langsung melalui aplikasi resmi kami untuk mendapatkan promo spesial minggu ini!\n\n#${brandName.replace(/\s+/g, '')} #SpecialtyCoffee #RoasteryStory #CoffeeCulture`,
        `Mulai rutinitas pagimu dengan kesegaran Cold Brew ${brandName} yang diseduh perlahan selama 16 jam menggunakan air murni pilihan. Hasilnya adalah cita rasa kopi yang halus, rendah asam, dan memberikan dorongan energi yang tahan lama sepanjang hari.

Dipadukan dengan susu oat creamy atau dinikmati langsung sebagai black coffee, setiap tegukan dirancang untuk menyegarkan fokus dan kreativitasmu sejak pagi hari.

Sudah minum kopi favoritmu hari ini? Bagikan momen pagimu dan tag @${username}!\n\n#${brandName.replace(/\s+/g, '')} #ColdBrewAesthetics #MorningRoutine #DailyCoffee`,
        `Di balik setiap cangkir latte yang hangat, ada dedikasi barista ${brandName} yang memastikan kalibrasi espresso dan tekstur micro-foam susu selalu berada pada suhu serta kepadatan yang sempurna.

Kami percaya bahwa secangkir kopi yang baik bukan hanya soal rasa, tetapi juga pengalaman hangat yang menyambutmu setiap kali melangkah masuk ke dalam gerai kami.

Simpan postingan ini dan ajak rekan kerjamu untuk coffee break sore ini!\n\n#${brandName.replace(/\s+/g, '')} #LatteArt #BaristaLife #CafeVibes`,
        `Sambut musim baru dengan varian minuman spesial terbaru dari ${brandName}! Memadukan espresso signature kami dengan sentuhan sirup floral alami dan krim lembut di atasnya yang memberikan sensasi manis menyegarkan.

Racikan eksklusif ini hanya tersedia dalam waktu terbatas di seluruh outlet selama bulan ini, disajikan dingin maupun hangat sesuai selera favoritmu.

Jangan sampai ketinggalan, cobain menu musiman ini sekarang dan beri tahu kami rating versi kamu di kolom komentar!\n\n#${brandName.replace(/\s+/g, '')} #SeasonalMenu #NewDrinkLaunch #CoffeeLovers`
      ]
    : isBeauty
    ? [
        `Perawatan kulit yang optimal selalu dimulai dari pemahaman mendalam tentang kebutuhan skin barrier-mu. Melalui riset dermatologi terbaru, ${brandName} menghadirkan rangkaian serum intensif yang membantu mengembalikan hidrasi alami kulit sejak pemakaian pertama.

Kandungan aktif Hyaluronic Acid multi-molekul dan Ceramide bekerja sinergis hingga ke lapisan epidermis dalam untuk mengunci kelembapan selama 72 jam penuh tanpa menyumbat pori-pori.

Temukan solusi perawatan harian yang tepat untuk jenis kulitmu melalui link di bio @${username}!\n\n#${brandName.replace(/\s+/g, '')} #BarrierRepair #ClinicalSkincare #HealthyGlow`,
        `Rutinitas skincare pagi tidak perlu rumit untuk memberikan hasil yang maksimal dan tahan lama. Cukup gunakan 3 langkah esensial dari ${brandName}: Gentle Cleanser, Hydrating Essence Toner, dan Daily Barrier Moisturizer sebelum mengaplikasikan sunscreen.

Teksturnya yang ringan dan cepat meresap membuat kulit terasa segar, lembap, serta siap menerima riasan wajah tanpa efek pilling sepanjang hari.

Apa produk ${brandName} andalanmu setiap pagi? Tulis di kolom komentar ya!\n\n#${brandName.replace(/\s+/g, '')} #MorningSkincare #DailyGlow #CleanBeauty`,
        `Lihat lebih dekat tekstur gel-cream lembut dari formula terbaru ${brandName} yang langsung meleleh saat menyentuh suhu kulit. Diformulasikan tanpa alkohol pengering dan pewangi sintetis sehingga aman untuk kulit paling sensitif sekalipun.

Dalam uji pemakaian selama 14 hari, 94% pengguna melaporkan berkurangnya tampilan kemerahan dan tekstur kulit yang terasa jauh lebih halus serta kenyal di pagi hari.

Dapatkan produk original dengan jaminan kualitas resmi hanya di official store ${brandName}.\n\n#${brandName.replace(/\s+/g, '')} #TextureTuesday #SensitiveSkinCare #SkincareCommunity`,
        `Komitmen ${brandName} terhadap kecantikan berkelanjutan kini hadir melalui inovasi kemasan isi ulang (eco-refill) yang mengurangi penggunaan plastik sekali pakai hingga 65% dibandingkan botol reguler.

Kamu tetap mendapatkan formula perawatan kulit berstandar klinis yang sama, sekaligus berkontribusi langsung dalam menjaga kelestarian lingkungan untuk masa depan yang lebih hijau.

Mari beralih ke langkah kecantikan yang lebih bijak bersama ${brandName} mulai hari ini.\n\n#${brandName.replace(/\s+/g, '')} #SustainableBeauty #EcoRefill #ConsciousSkincare`
      ]
    : [
        `Desain yang fungsional selalu berangkat dari detail-detail kecil yang mempermudah keseharian penggunanya. Dalam kampanye terbaru ini, ${brandName} mengeksplorasi harmoni antara tipografi modern, palet warna bersih, dan pengalaman produk yang intuitif.

Setiap elemen dirancang melalui proses riset mendalam untuk memastikan kualitas terbaik, ketahanan jangka panjang, serta estetika visual yang relevan di berbagai situasi penggunaan.

Jelajahi koleksi lengkap dan cerita di balik proses kreatif kami melalui tautan resmi di profil @${username}.\n\n#${brandName.replace(/\s+/g, '')} #DesignExcellence #ModernCraft #BrandIdentity`,
        `Di balik layar proses kreatif tim ${brandName}: mulai dari sketsa eksplorasi awal, pemilihan material premium, hingga tahap penyempurnaan akhir sebelum produk sampai ke tangan Anda.

Kami percaya bahwa kualitas sejati lahir dari kolaborasi erat antara ketelitian teknis dan kepekaan estetika yang tidak pernah berkompromi pada standar.

Bagikan pendapatmu tentang seri terbaru kami di kolom komentar di bawah!\n\n#${brandName.replace(/\s+/g, '')} #BehindTheScenes #CreativeDirection #ProductDesign`,
        `Terima kasih kepada ribuan pengguna setia ${brandName} yang telah membagikan cerita dan pengalaman nyata mereka minggu ini. Melihat bagaimana produk kami menjadi bagian dari perjalanan produktif dan gaya hidup Anda adalah inspirasi terbesar bagi tim kami.

Geser atau tonton selengkapnya untuk melihat ulasan komunitas dan tips memaksimalkan fitur unggulan kami dalam aktivitas sehari-hari.

Tag @${username} pada postinganmu untuk kesempatan ditampilkan di highlight mingguan kami!\n\n#${brandName.replace(/\s+/g, '')} #CommunityStories #CustomerSpotlight #EverydayEssentials`,
        `Menghadirkan standar baru dalam inovasi dan kemudahan penggunaan setiap hari. Koleksi edisi terbaru ${brandName} kini hadir dengan pembaruan performa yang lebih responsif serta tampilan visual yang lebih berani.

Dirancang untuk mendukung mobilitas tinggi dan gaya hidup modern, setiap detail mencerminkan dedikasi kami terhadap keunggulan produk.

Kunjungi kanal resmi ${brandName} sekarang untuk penawaran peluncuran perdana yang terbatas.\n\n#${brandName.replace(/\s+/g, '')} #NewRelease #InnovationFirst #ModernLifestyle`
      ];

  const now = Date.now();

  return Array.from({ length: count }, (_, idx) => {
    const isVertical = idx >= count - 3; // last few are vertical (reels)
    const contentType: 'Grid' | 'Vertical' = isVertical ? 'Vertical' : 'Grid';
    const format = isVertical ? 'Reel / Motion' : 'Single Post';
    const slideTotal = 1;

    const cover = createLightGrayAsset(
      brandName,
      `${isVertical ? 'Vertical Reel' : 'Grid Post'} #${idx + 1}`,
      1,
      slideTotal
    );

    const slides = [cover];

    return {
      id: `sync-${brand.id || 'brand'}-${now}-${idx}`,
      brandId: brand.id,
      title: sampleCaptions[idx % sampleCaptions.length],
      brand: {
        id: brand.id,
        name: brand.name,
        category: brand.category,
        logoBg: brand.logoBg || '#0F172A',
        logoTextColor: brand.logoTextColor || '#FFFFFF',
        logoText: brand.logoText || brand.name.slice(0, 2).toUpperCase(),
        logoUrl: brand.logoUrl
      },
      creator: {
        name: `@${username}`,
        handle: username,
        avatar: brand.logoUrl || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80`
      },
      coverImage: cover,
      images: slides,
      format,
      contentType,
      source: 'Sync Instagram',
      sourceUrl: `https://instagram.com/p/simulated_${now}_${idx}`,
      category: brand.category as any,
      industry: brand.category as any,
      style: ['Instagram Sync', isVertical ? 'Vertical 9:16' : 'Grid Feed', 'Modern Social'],
      colors: [brand.logoBg || '#0F172A', '#F1F5F9', '#38BDF8'],
      status: 'Menunggu Review',
      submittedBy: brand.submittedBy || 'David Miller (Contributor)',
      submittedAt: new Date(now - (idx + 1) * 86400000).toISOString(),
      slideCount: slideTotal,
      createdAt: new Date(now - (idx + 1) * 86400000).toISOString()
    };
  });
}
