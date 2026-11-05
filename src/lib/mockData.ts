import { ReferenceItem, Collection, UserProfile, AdminUser } from '../types';
import { createLightGrayAsset } from './assetGenerator';

const seedReferences: ReferenceItem[] = [
  // ================= 1. Skincare & Beauty =================
  {
    id: 'ref-aestura',
    title: 'Atobarrier 365 Cream Brand Campaign & Skin Barrier Guide',
    brand: {
      name: 'Aestura',
      category: 'Skincare & Beauty',
      logoText: 'AE',
      logoBg: '#0284C7',
      logoTextColor: '#FFFFFF',
      website: 'https://aestura.com'
    },
    creator: {
      name: 'Aestura Studio',
      handle: 'aestura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Aestura', 'Atobarrier 365 Cream', 1, 4),
    images: [
      createLightGrayAsset('Aestura', 'Slide 1 - Cover', 1, 4),
      createLightGrayAsset('Aestura', 'Slide 2 - Ceramides', 2, 4),
      createLightGrayAsset('Aestura', 'Slide 3 - Routine', 3, 4),
      createLightGrayAsset('Aestura', 'Slide 4 - Outro', 4, 4)
    ],
    format: 'Carousel',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Minimalist', 'Editorial Typography', 'Clean Layout'],
    colors: ['#0284C7', '#F0F9FF', '#0F172A'],
    fonts: ['Neue Haas Grotesk', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: true,
    slideCount: 4,
    viewsCount: 14200,
    likesCount: 1240,
    createdAt: '2026-11-01T12:00:00Z'
  },
  {
    id: 'ref-torriden',
    title: 'Dive In Low Molecular Hyaluronic Acid Serum Carousel',
    brand: {
      name: 'Torriden',
      category: 'Skincare & Beauty',
      logoText: 'TR',
      logoBg: '#38BDF8',
      logoTextColor: '#0F172A',
      website: 'https://torriden.com'
    },
    creator: {
      name: 'Torriden Lab',
      handle: 'torriden_official',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Torriden', 'Dive In Serum', 1, 4),
    images: [
      createLightGrayAsset('Torriden', 'Slide 1 - Hero', 1, 4),
      createLightGrayAsset('Torriden', 'Slide 2 - Ingredients', 2, 4),
      createLightGrayAsset('Torriden', 'Slide 3 - Texture', 3, 4),
      createLightGrayAsset('Torriden', 'Slide 4 - CTA', 4, 4)
    ],
    format: 'Carousel',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Pastel', 'Clean Typography', 'Minimalist'],
    colors: ['#38BDF8', '#E0F2FE', '#0369A1'],
    fonts: ['Inter', 'SF Pro Display'],
    status: 'approved',
    isFeatured: true,
    isNew: true,
    slideCount: 4,
    viewsCount: 12500,
    likesCount: 980,
    createdAt: '2026-10-31T09:30:00Z'
  },
  {
    id: 'ref-scarlett',
    title: 'Brightly Ever After Serum Product Launch & Benefits',
    brand: {
      name: 'SCARLETT',
      category: 'Skincare & Beauty',
      logoText: 'SC',
      logoBg: '#EC4899',
      logoTextColor: '#FFFFFF',
      website: 'https://scarlettwhitening.com'
    },
    creator: {
      name: 'Scarlett Creative',
      handle: 'scarlett_whitening',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('SCARLETT', 'Brightly Ever After', 1, 1),
    images: [
      createLightGrayAsset('SCARLETT', 'Brightly Ever After', 1, 1)
    ],
    format: 'Single Post',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Bold & Vibrant', 'Pastel'],
    colors: ['#EC4899', '#FDF2F8', '#831843'],
    fonts: ['Plus Jakarta Sans', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 1,
    viewsCount: 8900,
    likesCount: 650,
    createdAt: '2026-10-28T14:15:00Z'
  },

  // ================= 2. Finance =================
  {
    id: 'ref-monzo',
    title: 'Save More Together: Shared Tabs & Savings Pots Campaign',
    brand: {
      name: 'Monzo',
      category: 'Finance',
      logoText: 'MZ',
      logoBg: '#FF4F40',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/monzo/ffffff',
      website: 'https://monzo.com'
    },
    creator: {
      name: 'Monzo Design',
      handle: 'monzo_uk',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Monzo', 'Savings Pots', 1, 4),
    images: [
      createLightGrayAsset('Monzo', 'Slide 1 - Save Together', 1, 4),
      createLightGrayAsset('Monzo', 'Slide 2 - Auto Roundups', 2, 4),
      createLightGrayAsset('Monzo', 'Slide 3 - Group Pots', 3, 4),
      createLightGrayAsset('Monzo', 'Slide 4 - Download App', 4, 4)
    ],
    format: 'Carousel',
    category: 'Finance',
    industry: 'Finance',
    style: ['Bold & Vibrant', 'Clean Typography'],
    colors: ['#FF4F40', '#14233C', '#FFFFFF'],
    fonts: ['Graphik', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 18400,
    likesCount: 1540,
    createdAt: '2026-10-25T11:00:00Z'
  },
  {
    id: 'ref-bankjago',
    title: 'Kantong Finansial Kolaboratif & Budgeting Carousel',
    brand: {
      name: 'Bank Jago',
      category: 'Finance',
      logoText: 'JG',
      logoBg: '#F59E0B',
      logoTextColor: '#1E293B',
      website: 'https://jago.com'
    },
    creator: {
      name: 'Jago Creative',
      handle: 'bankjago',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Bank Jago', 'Kantong Finansial', 1, 3),
    images: [
      createLightGrayAsset('Bank Jago', 'Slide 1 - Kantong Jago', 1, 3),
      createLightGrayAsset('Bank Jago', 'Slide 2 - Atur Budget', 2, 3),
      createLightGrayAsset('Bank Jago', 'Slide 3 - Kolaborasi', 3, 3)
    ],
    format: 'Carousel',
    category: 'Finance',
    industry: 'Finance',
    style: ['Minimalist', 'Clean Typography'],
    colors: ['#F59E0B', '#FFFBEB', '#1E293B'],
    fonts: ['Inter', 'Poppins'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 3,
    viewsCount: 7600,
    likesCount: 520,
    createdAt: '2026-10-24T08:30:00Z'
  },

  // ================= 3. F&B =================
  {
    id: 'ref-bluebottle',
    title: 'Single Origin Pour Over Brewing Guide & Coffee Aesthetics',
    brand: {
      name: 'Blue Bottle',
      category: 'F&B',
      logoText: 'BB',
      logoBg: '#0284C7',
      logoTextColor: '#FFFFFF',
      website: 'https://bluebottlecoffee.com'
    },
    creator: {
      name: 'Blue Bottle Studio',
      handle: 'bluebottle',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Blue Bottle', 'Pour Over Guide', 1, 4),
    images: [
      createLightGrayAsset('Blue Bottle', 'Slide 1 - Grind Ratio', 1, 4),
      createLightGrayAsset('Blue Bottle', 'Slide 2 - Water Temp', 2, 4),
      createLightGrayAsset('Blue Bottle', 'Slide 3 - Blooming', 3, 4),
      createLightGrayAsset('Blue Bottle', 'Slide 4 - Enjoy Cup', 4, 4)
    ],
    format: 'Carousel',
    category: 'F&B',
    industry: 'F&B',
    style: ['Minimalist', 'Editorial Typography'],
    colors: ['#0284C7', '#FFFFFF', '#334155'],
    fonts: ['Century Gothic', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 16100,
    likesCount: 1390,
    createdAt: '2026-10-23T16:00:00Z'
  },
  {
    id: 'ref-kopikenangan',
    title: 'Kenangan Mantan Rebranding & Visual Identity Feed',
    brand: {
      name: 'Kopi Kenangan',
      category: 'F&B',
      logoText: 'KK',
      logoBg: '#78350F',
      logoTextColor: '#FEF3C7',
      website: 'https://kopikenangan.com'
    },
    creator: {
      name: 'Kenangan Design',
      handle: 'kopikenangan.id',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Kopi Kenangan', 'Kenangan Mantan Rebrand', 1, 1),
    images: [
      createLightGrayAsset('Kopi Kenangan', 'Kenangan Mantan Rebrand', 1, 1)
    ],
    format: 'Single Post',
    category: 'F&B',
    industry: 'F&B',
    style: ['Warm', 'Bold & Vibrant'],
    colors: ['#78350F', '#FEF3C7', '#D97706'],
    fonts: ['Plus Jakarta Sans', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 1,
    viewsCount: 11200,
    likesCount: 880,
    createdAt: '2026-10-22T10:00:00Z'
  },

  // ================= 4. Tech =================
  {
    id: 'ref-linear',
    title: 'Release 2026 Changelog & Minimalist Product Showcase',
    brand: {
      name: 'Linear',
      category: 'Tech',
      logoText: 'LN',
      logoBg: '#5E6AD2',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/linear/ffffff',
      website: 'https://linear.app'
    },
    creator: {
      name: 'Linear Design Team',
      handle: 'linear',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Linear', 'Release 2026', 1, 4),
    images: [
      createLightGrayAsset('Linear', 'Slide 1 - Release 2026', 1, 4),
      createLightGrayAsset('Linear', 'Slide 2 - Speed & Sync', 2, 4),
      createLightGrayAsset('Linear', 'Slide 3 - Insights', 3, 4),
      createLightGrayAsset('Linear', 'Slide 4 - Keyboard First', 4, 4)
    ],
    format: 'Carousel',
    category: 'Tech',
    industry: 'Tech',
    style: ['Dark Mode', 'Minimalist', 'Clean Typography'],
    colors: ['#0B0C0E', '#5E6AD2', '#F3F4F6'],
    fonts: ['Inter Display', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: true,
    slideCount: 4,
    viewsCount: 24500,
    likesCount: 2890,
    createdAt: '2026-11-01T08:00:00Z'
  },
  {
    id: 'ref-apple',
    title: 'Shot on iPhone Social Campaign & Creative Photography Carousel',
    brand: {
      name: 'Apple',
      category: 'Tech',
      logoText: 'AP',
      logoBg: '#000000',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/apple/ffffff',
      website: 'https://apple.com'
    },
    creator: {
      name: 'Apple Creative',
      handle: 'apple',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Apple', 'Shot on iPhone', 1, 4),
    images: [
      createLightGrayAsset('Apple', 'Slide 1 - Night Mode', 1, 4),
      createLightGrayAsset('Apple', 'Slide 2 - Portrait Depth', 2, 4),
      createLightGrayAsset('Apple', 'Slide 3 - Macro Details', 3, 4),
      createLightGrayAsset('Apple', 'Slide 4 - Shot by Creators', 4, 4)
    ],
    format: 'Carousel',
    category: 'Tech',
    industry: 'Tech',
    style: ['Minimalist', 'Editorial Typography'],
    colors: ['#000000', '#FFFFFF', '#6B7280'],
    fonts: ['SF Pro Display', 'SF Pro Text'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 31200,
    likesCount: 3820,
    createdAt: '2026-10-20T14:00:00Z'
  },

  // ================= 5. Fashion & Lifestyle =================
  {
    id: 'ref-gentlemonster',
    title: 'BOLD Collection 2026 Avant-Garde Eyewear Lookbook',
    brand: {
      name: 'Gentle Monster',
      category: 'Fashion & Lifestyle',
      logoText: 'GM',
      logoBg: '#18181B',
      logoTextColor: '#FFFFFF',
      website: 'https://gentlemonster.com'
    },
    creator: {
      name: 'GM Visual Lab',
      handle: 'gentlemonster',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Gentle Monster', 'BOLD Collection', 1, 4),
    images: [
      createLightGrayAsset('Gentle Monster', 'Slide 1 - Silhouette', 1, 4),
      createLightGrayAsset('Gentle Monster', 'Slide 2 - Titanium Frame', 2, 4),
      createLightGrayAsset('Gentle Monster', 'Slide 3 - Campaign Model', 3, 4),
      createLightGrayAsset('Gentle Monster', 'Slide 4 - Lookbook Catalog', 4, 4)
    ],
    format: 'Carousel',
    category: 'Fashion & Lifestyle',
    industry: 'Fashion & Lifestyle',
    style: ['Brutalist', 'Editorial Typography', 'Dark Mode'],
    colors: ['#18181B', '#F4F4F5', '#71717A'],
    fonts: ['Neue Montreal', 'Cinzel'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 19800,
    likesCount: 2150,
    createdAt: '2026-10-19T13:00:00Z'
  },
  {
    id: 'ref-uniqlo',
    title: 'LifeWear Essentials Seasonal Moodboard & Outfit Styling',
    brand: {
      name: 'Uniqlo',
      category: 'Fashion & Lifestyle',
      logoText: 'UQ',
      logoBg: '#E60012',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/uniqlo/ffffff',
      website: 'https://uniqlo.com'
    },
    creator: {
      name: 'LifeWear Studio',
      handle: 'uniqlo_official',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Uniqlo', 'LifeWear Essentials', 1, 3),
    images: [
      createLightGrayAsset('Uniqlo', 'Slide 1 - Daily Linen', 1, 3),
      createLightGrayAsset('Uniqlo', 'Slide 2 - Color Palette', 2, 3),
      createLightGrayAsset('Uniqlo', 'Slide 3 - Style Formula', 3, 3)
    ],
    format: 'Carousel',
    category: 'Fashion & Lifestyle',
    industry: 'Fashion & Lifestyle',
    style: ['Minimalist', 'Clean Typography'],
    colors: ['#EF4444', '#FFFFFF', '#D1D5DB'],
    fonts: ['Futura', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 3,
    viewsCount: 13400,
    likesCount: 1100,
    createdAt: '2026-10-18T10:00:00Z'
  },

  // ================= 6. Home & Living =================
  {
    id: 'ref-ikea',
    title: 'Small Space Living Ideas & Nordic Home Inspiration',
    brand: {
      name: 'IKEA',
      category: 'Home & Living',
      logoText: 'IK',
      logoBg: '#0058A3',
      logoTextColor: '#FFDA1A',
      logoUrl: 'https://cdn.simpleicons.org/ikea/ffda1a',
      website: 'https://ikea.com'
    },
    creator: {
      name: 'IKEA Living Lab',
      handle: 'ikea_design',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('IKEA', 'Small Space Living', 1, 4),
    images: [
      createLightGrayAsset('IKEA', 'Slide 1 - Studio Layout', 1, 4),
      createLightGrayAsset('IKEA', 'Slide 2 - Modular Storage', 2, 4),
      createLightGrayAsset('IKEA', 'Slide 3 - Lighting Guide', 3, 4),
      createLightGrayAsset('IKEA', 'Slide 4 - Budget Friendly', 4, 4)
    ],
    format: 'Carousel',
    category: 'Home & Living',
    industry: 'Home & Living',
    style: ['Clean Typography', 'Minimalist'],
    colors: ['#0058A3', '#FFCC00', '#F3F4F6'],
    fonts: ['Noto Sans', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 17300,
    likesCount: 1420,
    createdAt: '2026-10-17T15:00:00Z'
  },
  {
    id: 'ref-muji',
    title: 'Minimalist Living Storage Solutions & Clean Spaces',
    brand: {
      name: 'Muji',
      category: 'Home & Living',
      logoText: 'MUJI',
      logoBg: '#7F1D1D',
      logoTextColor: '#FFFFFF',
      website: 'https://muji.com'
    },
    creator: {
      name: 'Muji Global',
      handle: 'muji_japan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Muji', 'Minimalist Storage', 1, 1),
    images: [
      createLightGrayAsset('Muji', 'Minimalist Storage', 1, 1)
    ],
    format: 'Single Post',
    category: 'Home & Living',
    industry: 'Home & Living',
    style: ['Minimalist', 'Editorial Typography'],
    colors: ['#7F1D1D', '#F9FAFB', '#6B7280'],
    fonts: ['Helvetica Neue', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 1,
    viewsCount: 9800,
    likesCount: 840,
    createdAt: '2026-10-16T11:00:00Z'
  },

  // ================= 7. Education =================
  {
    id: 'ref-duolingo',
    title: '100-Day Streak Milestone Celebration & Gamified Learning Post',
    brand: {
      name: 'Duolingo',
      category: 'Education',
      logoText: 'DL',
      logoBg: '#58CC02',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/duolingo/ffffff',
      website: 'https://duolingo.com'
    },
    creator: {
      name: 'Duolingo Social',
      handle: 'duolingo',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Duolingo', '100-Day Streak', 1, 1),
    images: [
      createLightGrayAsset('Duolingo', '100-Day Streak', 1, 1)
    ],
    format: 'Single Post',
    category: 'Education',
    industry: 'Education',
    style: ['Bold & Vibrant', 'Playful'],
    colors: ['#58CC02', '#FFC800', '#1F2937'],
    fonts: ['DIN Round', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: true,
    slideCount: 1,
    viewsCount: 22100,
    likesCount: 3100,
    createdAt: '2026-10-30T17:00:00Z'
  },
  {
    id: 'ref-ruangguru',
    title: 'Strategi Belajar Efektif & Mind Mapping Infographic Carousel',
    brand: {
      name: 'Ruangguru',
      category: 'Education',
      logoText: 'RG',
      logoBg: '#0284C7',
      logoTextColor: '#FFFFFF',
      website: 'https://ruangguru.com'
    },
    creator: {
      name: 'Ruangguru Media',
      handle: 'ruangguru',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Ruangguru', 'Mind Mapping Guide', 1, 4),
    images: [
      createLightGrayAsset('Ruangguru', 'Slide 1 - Metode Feynman', 1, 4),
      createLightGrayAsset('Ruangguru', 'Slide 2 - Pomodoro 25/5', 2, 4),
      createLightGrayAsset('Ruangguru', 'Slide 3 - Spaced Repetition', 3, 4),
      createLightGrayAsset('Ruangguru', 'Slide 4 - Praktik Mandiri', 4, 4)
    ],
    format: 'Carousel',
    category: 'Education',
    industry: 'Education',
    style: ['Clean Typography', 'Bold & Vibrant'],
    colors: ['#0284C7', '#E0F2FE', '#0F172A'],
    fonts: ['Poppins', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 4,
    viewsCount: 14700,
    likesCount: 1250,
    createdAt: '2026-10-15T09:00:00Z'
  },

  // ================= 8. Esport =================
  {
    id: 'ref-t1',
    title: 'Worlds Championship Victory & Esports Team Merchandise Lineup',
    brand: {
      name: 'T1',
      category: 'Esport',
      logoText: 'T1',
      logoBg: '#E4002B',
      logoTextColor: '#FFFFFF',
      logoUrl: 'https://cdn.simpleicons.org/riotgames/ffffff',
      website: 'https://t1.gg'
    },
    creator: {
      name: 'T1 Media',
      handle: 't1lol',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('T1', 'Championship Victory', 1, 4),
    images: [
      createLightGrayAsset('T1', 'Slide 1 - Trophy Lift', 1, 4),
      createLightGrayAsset('T1', 'Slide 2 - Roster Lineup', 2, 4),
      createLightGrayAsset('T1', 'Slide 3 - Jersey Edition', 3, 4),
      createLightGrayAsset('T1', 'Slide 4 - Thank You Fans', 4, 4)
    ],
    format: 'Carousel',
    category: 'Esport',
    industry: 'Esport',
    style: ['Dark Mode', 'Bold & Vibrant'],
    colors: ['#E11D48', '#000000', '#F43F5E'],
    fonts: ['Druk Wide', 'Inter'],
    status: 'approved',
    isFeatured: true,
    isNew: false,
    slideCount: 4,
    viewsCount: 28900,
    likesCount: 4120,
    createdAt: '2026-10-29T18:00:00Z'
  },
  {
    id: 'ref-fnatic',
    title: 'Pro Gaming Gear Launch & Black-and-Orange Aesthetic Post',
    brand: {
      name: 'Fnatic',
      category: 'Esport',
      logoText: 'FN',
      logoBg: '#EA580C',
      logoTextColor: '#FFFFFF',
      website: 'https://fnatic.com'
    },
    creator: {
      name: 'Fnatic Gear',
      handle: 'fnatic',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Fnatic', 'Pro Gaming Gear', 1, 1),
    images: [
      createLightGrayAsset('Fnatic', 'Pro Gaming Gear', 1, 1)
    ],
    format: 'Single Post',
    category: 'Esport',
    industry: 'Esport',
    style: ['Dark Mode', 'Brutalist'],
    colors: ['#EA580C', '#0A0A0A', '#FFFFFF'],
    fonts: ['Tungsten', 'Inter'],
    status: 'approved',
    isFeatured: false,
    isNew: false,
    slideCount: 1,
    viewsCount: 16800,
    likesCount: 1950,
    createdAt: '2026-10-27T12:00:00Z'
  },

  // ================= 9. Pending / Curation Queue for Admin =================
  {
    id: 'ref-pending-laneige',
    title: 'Water Bank Blue Hyaluronic Cream Campaign Proposal',
    brand: {
      name: 'Laneige',
      category: 'Skincare & Beauty',
      logoText: 'LN',
      logoBg: '#3B82F6',
      logoTextColor: '#FFFFFF',
      website: 'https://laneige.com'
    },
    creator: {
      name: 'Community Submitter',
      handle: 'beautycurator',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Laneige', 'Water Bank Campaign', 1, 4),
    images: [
      createLightGrayAsset('Laneige', 'Slide 1 - Water Bank', 1, 4),
      createLightGrayAsset('Laneige', 'Slide 2 - Deep Hydration', 2, 4),
      createLightGrayAsset('Laneige', 'Slide 3 - Micro Hyaluronic', 3, 4),
      createLightGrayAsset('Laneige', 'Slide 4 - Routine Step', 4, 4)
    ],
    format: 'Carousel',
    category: 'Skincare & Beauty',
    industry: 'Skincare & Beauty',
    style: ['Clean Typography', 'Pastel'],
    colors: ['#3B82F6', '#EFF6FF', '#1E40AF'],
    fonts: ['Inter'],
    status: 'pending',
    isFeatured: false,
    isNew: true,
    slideCount: 4,
    createdAt: '2026-11-01T15:00:00Z'
  },
  {
    id: 'ref-rejected-spam',
    title: 'Low Quality Random Image Upload Test',
    brand: {
      name: 'Unknown Brand',
      category: 'Tech',
      logoText: 'UB',
      logoBg: '#64748B',
      logoTextColor: '#FFFFFF'
    },
    creator: {
      name: 'Spam Submitter',
      handle: 'spamtest',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: createLightGrayAsset('Unknown Brand', 'Low Quality Test', 1, 1),
    images: [
      createLightGrayAsset('Unknown Brand', 'Low Quality Test', 1, 1)
    ],
    format: 'Single Post',
    category: 'Tech',
    industry: 'Tech',
    style: ['Brutalist'],
    colors: ['#FF0000', '#000000'],
    fonts: ['Arial'],
    status: 'rejected',
    isFeatured: false,
    isNew: false,
    slideCount: 1,
    createdAt: '2026-10-29T10:00:00Z'
  }
];

// Real Authentic World & Regional Brands with real official vector logos & brand background colors
const realBrandsCatalog: Array<{
  name: string;
  category: ReferenceItem['category'];
  logoUrl: string;
  logoBg: string;
  logoTextColor: string;
  title: string;
  website: string;
  colors: string[];
  style: string[];
}> = [
  { name: 'T1', category: 'Esport', logoUrl: 'https://cdn.simpleicons.org/riotgames/ffffff', logoBg: '#E4002B', logoTextColor: '#FFFFFF', title: 'Worlds Championship Victory & Esports Team Merchandise Lineup', website: 'https://t1.gg', colors: ['#E4002B', '#000000', '#FFFFFF'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Monzo', category: 'Finance', logoUrl: 'https://cdn.simpleicons.org/monzo/ff4f40', logoBg: '#14233C', logoTextColor: '#FFFFFF', title: 'Save More Together: Shared Tabs & Savings Pots Campaign', website: 'https://monzo.com', colors: ['#FF4F40', '#14233C', '#FFFFFF'], style: ['Bold & Vibrant', 'Clean Typography'] },
  { name: 'Nike', category: 'Sport', logoUrl: 'https://cdn.simpleicons.org/nike/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Just Do It: Motion Typography & Seasonal Product Campaign', website: 'https://nike.com', colors: ['#000000', '#F5F5F5', '#E5E5E5'], style: ['Minimalist', 'Clean Typography'] },
  { name: 'Apple', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/apple/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Designed by Apple in California: Keynote Minimalist System', website: 'https://apple.com', colors: ['#000000', '#FBFBFD', '#86868B'], style: ['Minimalist', 'Clean Layout'] },
  { name: 'Spotify', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/spotify/ffffff', logoBg: '#1ED760', logoTextColor: '#000000', title: 'Spotify Wrapped & Dynamic Editorial Design Language', website: 'https://spotify.com', colors: ['#1ED760', '#121212', '#FFFFFF'], style: ['Bold & Vibrant', 'Dark Mode'] },
  { name: 'Starbucks', category: 'F&B', logoUrl: 'https://cdn.simpleicons.org/starbucks/ffffff', logoBg: '#006241', logoTextColor: '#FFFFFF', title: 'Craft & Heritage: Seasonal Roast & Coffee House Visuals', website: 'https://starbucks.com', colors: ['#006241', '#D4E9E2', '#1E3932'], style: ['Clean Layout', 'Minimalist'] },
  { name: 'IKEA', category: 'Home & Living', logoUrl: 'https://cdn.simpleicons.org/ikea/ffda1a', logoBg: '#0058A3', logoTextColor: '#FFDA1A', title: 'Democratic Design: Flatpack Furniture Catalog & Living Space Ideas', website: 'https://ikea.com', colors: ['#0058A3', '#FFDA1A', '#FFFFFF'], style: ['Clean Typography', 'Minimalist'] },
  { name: 'Duolingo', category: 'Education', logoUrl: 'https://cdn.simpleicons.org/duolingo/ffffff', logoBg: '#58CC02', logoTextColor: '#FFFFFF', title: 'Gamified Language Learning: Viral Social & Animation Guidelines', website: 'https://duolingo.com', colors: ['#58CC02', '#2B70C9', '#FF4B4B'], style: ['Bold & Vibrant', 'Pastel'] },
  { name: 'Zara', category: 'Fashion & Lifestyle', logoUrl: 'https://cdn.simpleicons.org/zara/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Autumn / Winter Runway Editorial & High Fashion Visual Grid', website: 'https://zara.com', colors: ['#000000', '#FFFFFF', '#666666'], style: ['Editorial Typography', 'Minimalist'] },
  { name: 'Dior', category: 'Skincare & Beauty', logoUrl: 'https://cdn.simpleicons.org/dior/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Capture Totale & Sauvage: Haute Parfumerie & Skincare Brand Book', website: 'https://dior.com', colors: ['#000000', '#EAE6E1', '#C6A56E'], style: ['Minimalist', 'Editorial Typography'] },
  { name: 'Stripe', category: 'Finance', logoUrl: 'https://cdn.simpleicons.org/stripe/ffffff', logoBg: '#635BFF', logoTextColor: '#FFFFFF', title: 'Financial Infrastructure for the Internet: Global Payments Flow Design', website: 'https://stripe.com', colors: ['#635BFF', '#0A2540', '#00D4FF'], style: ['Clean Typography', 'Minimalist'] },
  { name: 'Tesla', category: 'Transportation', logoUrl: 'https://cdn.simpleicons.org/tesla/ffffff', logoBg: '#E82127', logoTextColor: '#FFFFFF', title: 'Accelerating Sustainable Energy: Cybertruck & Autopilot UI Guidelines', website: 'https://tesla.com', colors: ['#E82127', '#000000', '#F4F4F4'], style: ['Dark Mode', 'Minimalist'] },
  { name: 'Gojek', category: 'Services', logoUrl: 'https://cdn.simpleicons.org/gojek/ffffff', logoBg: '#00AA13', logoTextColor: '#FFFFFF', title: 'Pasti Ada Jalan: Super-App Illustration & Iconography Framework', website: 'https://gojek.com', colors: ['#00AA13', '#FFFFFF', '#101820'], style: ['Bold & Vibrant', 'Clean Layout'] },
  { name: 'Linear', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/linear/ffffff', logoBg: '#5E6AD2', logoTextColor: '#FFFFFF', title: 'Issue Tracking Built for High-Performance Teams & Dark Mode Craft', website: 'https://linear.app', colors: ['#5E6AD2', '#0E0F12', '#222326'], style: ['Dark Mode', 'Minimalist'] },
  { name: 'Anthropic', category: 'Artificial Intelligence', logoUrl: 'https://cdn.simpleicons.org/anthropic/ffffff', logoBg: '#CC785C', logoTextColor: '#FFFFFF', title: 'Claude 3.5 Sonnet: Constitutional AI Research & Product Launch', website: 'https://anthropic.com', colors: ['#CC785C', '#191919', '#FAF7F2'], style: ['Editorial Typography', 'Minimalist'] },
  { name: 'Airbnb', category: 'Services', logoUrl: 'https://cdn.simpleicons.org/airbnb/ffffff', logoBg: '#FF5A5F', logoTextColor: '#FFFFFF', title: 'Belong Anywhere: Global Stays, Experiences & Host Identity Showcase', website: 'https://airbnb.com', colors: ['#FF5A5F', '#00A699', '#484848'], style: ['Clean Layout', 'Pastel'] },
  { name: 'Notion', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/notion/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Your Connected Workspace: Modular Typography & Iconography System', website: 'https://notion.so', colors: ['#000000', '#FFFFFF', '#F7F6F3'], style: ['Minimalist', 'Clean Typography'] },
  { name: 'Porsche', category: 'Transportation', logoUrl: 'https://cdn.simpleicons.org/porsche/ffffff', logoBg: '#D5001C', logoTextColor: '#FFFFFF', title: 'Driven by Dreams: 911 GT3 RS Heritage Engineering & Poster Layouts', website: 'https://porsche.com', colors: ['#D5001C', '#000000', '#F2F2F2'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'McDonald\'s', category: 'F&B', logoUrl: 'https://cdn.simpleicons.org/mcdonalds/fbc817', logoBg: '#DA291C', logoTextColor: '#FBC817', title: 'I\'m Lovin\' It: Global Visual Identity & Packaging Architecture', website: 'https://mcdonalds.com', colors: ['#FBC817', '#DA291C', '#27251F'], style: ['Bold & Vibrant', 'Clean Layout'] },
  { name: 'Adidas', category: 'Sport', logoUrl: 'https://cdn.simpleicons.org/adidas/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Impossible is Nothing: Originals Trefoil Heritage & World Cup Kits', website: 'https://adidas.com', colors: ['#000000', '#FFFFFF', '#0051A5'], style: ['Editorial Typography', 'Clean Layout'] },
  { name: 'Figma', category: 'Creative Agency', logoUrl: 'https://cdn.simpleicons.org/figma/f24e1e', logoBg: '#1E1E1E', logoTextColor: '#FFFFFF', title: 'Config Annual Conference Identity & Collaborative Canvas Design', website: 'https://figma.com', colors: ['#F24E1E', '#A259FF', '#1ABCFE'], style: ['Bold & Vibrant', 'Clean Typography'] },
  { name: 'Revolut', category: 'Finance', logoUrl: 'https://cdn.simpleicons.org/revolut/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'One App For All Things Money: Multi-Currency & Ultra Metal Cards', website: 'https://revolut.com', colors: ['#000000', '#FFFFFF', '#1969FF'], style: ['Minimalist', 'Dark Mode'] },
  { name: 'United Nations', category: 'Organisation', logoUrl: 'https://cdn.simpleicons.org/unitednations/ffffff', logoBg: '#009EDB', logoTextColor: '#FFFFFF', title: 'Sustainable Development Goals: 17 Global Impact Badges', website: 'https://un.org', colors: ['#009EDB', '#FFFFFF', '#1F2937'], style: ['Clean Typography', 'Editorial Typography'] },
  { name: 'Perplexity', category: 'Artificial Intelligence', logoUrl: 'https://cdn.simpleicons.org/perplexity/ffffff', logoBg: '#20808D', logoTextColor: '#FFFFFF', title: 'Where Knowledge Begins: Clean Citation Card & Realtime Query System', website: 'https://perplexity.ai', colors: ['#20808D', '#0F172A', '#F1F5F9'], style: ['Minimalist', 'Clean Layout'] },
  { name: 'Steam', category: 'Esport', logoUrl: 'https://cdn.simpleicons.org/steam/ffffff', logoBg: '#171A21', logoTextColor: '#FFFFFF', title: 'The Ultimate Gaming Platform: Steam Deck UI & Store Badging', website: 'https://steampowered.com', colors: ['#171A21', '#66C0F4', '#1B2838'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Uniqlo', category: 'Fashion & Lifestyle', logoUrl: 'https://cdn.simpleicons.org/uniqlo/ffffff', logoBg: '#E60012', logoTextColor: '#FFFFFF', title: 'LifeWear Simple Made Better: UT Graphic Tee Capsule Collection', website: 'https://uniqlo.com', colors: ['#E60012', '#FFFFFF', '#333333'], style: ['Minimalist', 'Clean Typography'] },
  { name: 'Netflix', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/netflix/e50914', logoBg: '#000000', logoTextColor: '#E50914', title: 'See What\'s Next: Cinematic Ribbon Key Art & Series Typography', website: 'https://netflix.com', colors: ['#E50914', '#000000', '#E5E5E5'], style: ['Dark Mode', 'Editorial Typography'] },
  { name: 'Grab', category: 'Services', logoUrl: 'https://cdn.simpleicons.org/grab/ffffff', logoBg: '#00B140', logoTextColor: '#FFFFFF', title: 'Everyday Everything App: Food Delivery & Digital Wallet Design', website: 'https://grab.com', colors: ['#00B140', '#FFFFFF', '#242526'], style: ['Clean Layout', 'Bold & Vibrant'] },
  { name: 'Coursera', category: 'Education', logoUrl: 'https://cdn.simpleicons.org/coursera/ffffff', logoBg: '#0056D2', logoTextColor: '#FFFFFF', title: 'Learn Without Limits: Professional Certificates & University Curriculum', website: 'https://coursera.org', colors: ['#0056D2', '#FFFFFF', '#1F1F1F'], style: ['Clean Typography', 'Pastel'] },
  { name: 'Red Bull', category: 'F&B', logoUrl: 'https://cdn.simpleicons.org/redbull/ffffff', logoBg: '#001A4B', logoTextColor: '#FFFFFF', title: 'Gives You Wings: Extreme Sports Sponsorship & Formula 1 Livery Guide', website: 'https://redbull.com', colors: ['#CC0000', '#001A4B', '#FFCC00'], style: ['Bold & Vibrant', 'Dark Mode'] },
  { name: 'Razer', category: 'Esport', logoUrl: 'https://cdn.simpleicons.org/razer/00ff00', logoBg: '#000000', logoTextColor: '#00FF00', title: 'For Gamers. By Gamers: Chroma RGB Ecosystem & Hardware Packaging', website: 'https://razer.com', colors: ['#00FF00', '#000000', '#222222'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Aesop', category: 'Skincare & Beauty', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Aesop_logo_2013.svg', logoBg: '#252525', logoTextColor: '#FFFEF2', title: 'Formulations for Skin, Hair & Body: Architectural Store Identity', website: 'https://aesop.com', colors: ['#252525', '#FFFEF2', '#333333'], style: ['Editorial Typography', 'Minimalist'] },
  { name: 'Hermès', category: 'Fashion & Lifestyle', logoUrl: 'https://cdn.simpleicons.org/hermes/ffffff', logoBg: '#F37021', logoTextColor: '#FFFFFF', title: 'Contemporary Artisans Since 1837: Orange Box Packaging & Silk Scarf Prints', website: 'https://hermes.com', colors: ['#F37021', '#2C2A29', '#E6E1D6'], style: ['Editorial Typography', 'Minimalist'] },
  { name: 'Target', category: 'Home & Living', logoUrl: 'https://cdn.simpleicons.org/target/ffffff', logoBg: '#CC0000', logoTextColor: '#FFFFFF', title: 'Expect More. Pay Less: Modern Threshold Furniture & Home Decor', website: 'https://target.com', colors: ['#CC0000', '#FFFFFF', '#333333'], style: ['Clean Layout', 'Bold & Vibrant'] },
  { name: 'Shopee', category: 'Services', logoUrl: 'https://cdn.simpleicons.org/shopee/ffffff', logoBg: '#EE4D2D', logoTextColor: '#FFFFFF', title: '9.9 Super Shopping Day: Mega Sale Banner Design System & Gamification', website: 'https://shopee.com', colors: ['#EE4D2D', '#FFFFFF', '#333333'], style: ['Bold & Vibrant', 'Clean Layout'] },
  { name: 'Dribbble', category: 'Creative Agency', logoUrl: 'https://cdn.simpleicons.org/dribbble/ffffff', logoBg: '#EA4C89', logoTextColor: '#FFFFFF', title: 'The World\'s Destination for Design: Portfolio Feed & Pro Badging', website: 'https://dribbble.com', colors: ['#EA4C89', '#0D0C22', '#F3F3F4'], style: ['Clean Layout', 'Pastel'] },
  { name: 'Awwwards', category: 'Creative Agency', logoUrl: 'https://cdn.simpleicons.org/awwwards/ffffff', logoBg: '#111111', logoTextColor: '#FFFFFF', title: 'Site of the Day Annual Book: Experimental Web Layouts & Case Studies', website: 'https://awwwards.com', colors: ['#000000', '#FFFFFF', '#222222'], style: ['Dark Mode', 'Editorial Typography'] },
  { name: 'Udemy', category: 'Education', logoUrl: 'https://cdn.simpleicons.org/udemy/ffffff', logoBg: '#A435F0', logoTextColor: '#FFFFFF', title: 'Skills for Your Future: Course Thumbnail System & Instructor Branding', website: 'https://udemy.com', colors: ['#A435F0', '#1C1D1F', '#FFFFFF'], style: ['Clean Typography', 'Bold & Vibrant'] },
  { name: 'Wikipedia', category: 'Organisation', logoUrl: 'https://cdn.simpleicons.org/wikipedia/ffffff', logoBg: '#1A1A1A', logoTextColor: '#FFFFFF', title: 'The Free Encyclopedia: Global Knowledge Graph & Clean Typography', website: 'https://wikipedia.org', colors: ['#000000', '#FFFFFF', '#EAECF0'], style: ['Clean Typography', 'Minimalist'] },
  { name: 'Ferrari', category: 'Transportation', logoUrl: 'https://cdn.simpleicons.org/ferrari/fff200', logoBg: '#D40000', logoTextColor: '#FFF200', title: 'Scuderia Ferrari: Prancing Horse Heritage & F1 Team Identity', website: 'https://ferrari.com', colors: ['#D40000', '#FFF200', '#000000'], style: ['Bold & Vibrant', 'Dark Mode'] },
  { name: 'Coca-Cola', category: 'F&B', logoUrl: 'https://cdn.simpleicons.org/cocacola/ffffff', logoBg: '#F40009', logoTextColor: '#FFFFFF', title: 'Real Magic: Dynamic Ribbon Script & Iconic Contour Bottle Graphic System', website: 'https://coca-cola.com', colors: ['#F40009', '#FFFFFF', '#000000'], style: ['Bold & Vibrant', 'Clean Layout'] },
  { name: 'Hugging Face', category: 'Artificial Intelligence', logoUrl: 'https://cdn.simpleicons.org/huggingface/000000', logoBg: '#FFD21E', logoTextColor: '#000000', title: 'The AI Community Building the Future: Model Hub & Spaces UI Kit', website: 'https://huggingface.co', colors: ['#FFD21E', '#090A0F', '#FFAC33'], style: ['Bold & Vibrant', 'Clean Layout'] },
  { name: 'G2 Esports', category: 'Esport', logoUrl: 'https://cdn.simpleicons.org/g2/ffffff', logoBg: '#000000', logoTextColor: '#EE3124', title: 'Samurai Mask Crest: Major Esports Tournament Jerseys & Social Media Kits', website: 'https://g2esports.com', colors: ['#000000', '#EE3124', '#FFFFFF'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Puma', category: 'Sport', logoUrl: 'https://cdn.simpleicons.org/puma/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Forever Faster: Running Shoe Launch & Motorsport Apparel Guidelines', website: 'https://puma.com', colors: ['#000000', '#BA0C2F', '#FFFFFF'], style: ['Minimalist', 'Editorial Typography'] },
  { name: 'PayPal', category: 'Finance', logoUrl: 'https://cdn.simpleicons.org/paypal/ffffff', logoBg: '#003087', logoTextColor: '#FFFFFF', title: 'The New Way to Checkout: Simplified One-Touch Payment Screen Patterns', website: 'https://paypal.com', colors: ['#003087', '#0079C1', '#FFFFFF'], style: ['Clean Typography', 'Minimalist'] },
  { name: 'Discord', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/discord/ffffff', logoBg: '#5865F2', logoTextColor: '#FFFFFF', title: 'Your Place to Talk and Hang Out: Nitro Badges & Channel Header Styles', website: 'https://discord.com', colors: ['#5865F2', '#23272A', '#FFFFFF'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Google', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/google/4285F4', logoBg: '#FFFFFF', logoTextColor: '#000000', title: 'Material You Design Guidelines & Dynamic Color Palette Tokens', website: 'https://google.com', colors: ['#4285F4', '#34A853', '#FBBC05'], style: ['Minimalist', 'Clean Layout'] },
  { name: 'TikTok', category: 'Tech', logoUrl: 'https://cdn.simpleicons.org/tiktok/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Make Your Day: Short-form Vertical Video Design Patterns & Stickers', website: 'https://tiktok.com', colors: ['#000000', '#00F2FE', '#FE2C55'], style: ['Dark Mode', 'Bold & Vibrant'] },
  { name: 'Uber', category: 'Services', logoUrl: 'https://cdn.simpleicons.org/uber/ffffff', logoBg: '#000000', logoTextColor: '#FFFFFF', title: 'Move the Way You Want: Mobility & Global Fleet Typographic Hierarchy', website: 'https://uber.com', colors: ['#000000', '#FFFFFF', '#666666'], style: ['Minimalist', 'Dark Mode'] }
];

export const initialReferences: ReferenceItem[] = [
  // 1. Diverse real brands catalog so landing page "For You" has a wide mix of brands
  ...realBrandsCatalog.map((item, idx): ReferenceItem => {
    const isCarousel = idx % 3 !== 0;
    const slideCount = isCarousel ? 4 : 1;
    const existingSeed = seedReferences.find(
      (s) => s.brand.name.toLowerCase() === item.name.toLowerCase()
    );
    const id = existingSeed ? existingSeed.id : `ref-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

    return {
      id,
      title: item.title,
      brand: {
        name: item.name,
        category: item.category,
        logoUrl: item.logoUrl,
        logoText: item.name.slice(0, 2).toUpperCase(),
        logoBg: item.logoBg,
        logoTextColor: item.logoTextColor,
        website: item.website,
      },
      creator: {
        name: `${item.name} Studio`,
        handle: `${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}_design`,
        avatar: `https://images.unsplash.com/photo-${1500000000000 + (idx * 12345) % 100000000}?w=100&auto=format&fit=crop&q=80`,
      },
      coverImage: createLightGrayAsset(item.name, 'Cover', 1, slideCount),
      images: isCarousel
        ? [
            createLightGrayAsset(item.name, 'Slide 1', 1, 4),
            createLightGrayAsset(item.name, 'Slide 2', 2, 4),
            createLightGrayAsset(item.name, 'Slide 3', 3, 4),
            createLightGrayAsset(item.name, 'Slide 4', 4, 4),
          ]
        : [createLightGrayAsset(item.name, 'Single', 1, 1)],
      format: isCarousel ? 'Carousel' : 'Single Post',
      category: item.category,
      industry: item.category,
      style: item.style,
      colors: item.colors,
      fonts: ['Inter', 'Neue Haas Grotesk'],
      status: 'approved',
      isFeatured: idx < 8,
      isNew: idx < 5,
      slideCount,
      viewsCount: 12000 + (idx * 730) % 35000,
      likesCount: 800 + (idx * 95) % 4500,
      createdAt: new Date(Date.UTC(2026, 10, 4, 20, 0, 0) - idx * 3600000).toISOString(),
    };
  }),
  // 2. Continuous varied items for infinite scroll
  ...Array.from({ length: 240 }, (_, index): ReferenceItem => {
    const brand = realBrandsCatalog[(index + 7) % realBrandsCatalog.length];
    const edition = Math.floor(index / realBrandsCatalog.length) + 2;
    const isCarousel = index % 2 === 0;
    const slideCount = isCarousel ? 4 : 1;
    return {
      id: `ref-mock-${index + 1}`,
      title: `${brand.title} — Edition ${edition}`,
      brand: {
        name: brand.name,
        category: brand.category,
        logoUrl: brand.logoUrl,
        logoText: brand.name.slice(0, 2).toUpperCase(),
        logoBg: brand.logoBg,
        logoTextColor: brand.logoTextColor,
        website: brand.website,
      },
      creator: {
        name: `${brand.name} Creative`,
        handle: `${brand.name.toLowerCase().replace(/[^a-z0-9]/g, '')}_creative`,
        avatar: '',
      },
      coverImage: createLightGrayAsset(brand.name, `Edition ${edition}`, 1, slideCount),
      images: isCarousel
        ? [
            createLightGrayAsset(brand.name, 'Slide 1', 1, 4),
            createLightGrayAsset(brand.name, 'Slide 2', 2, 4),
            createLightGrayAsset(brand.name, 'Slide 3', 3, 4),
            createLightGrayAsset(brand.name, 'Slide 4', 4, 4),
          ]
        : [createLightGrayAsset(brand.name, 'Single', 1, 1)],
      format: isCarousel ? 'Carousel' : 'Single Post',
      category: brand.category,
      industry: brand.category,
      style: brand.style,
      colors: brand.colors,
      fonts: ['Inter'],
      status: 'approved',
      isFeatured: false,
      isNew: false,
      slideCount,
      viewsCount: 5000 + (index * 43) % 20000,
      likesCount: 300 + (index * 29) % 2000,
      createdAt: new Date(Date.UTC(2026, 9, 30, 0, 0, 0) - index * 7200000).toISOString(),
    };
  }),
  // 3. Keep pending & rejected community submissions for admin curation tests
  ...seedReferences.filter((s) => s.status !== 'approved'),
];

export const initialCollections: Collection[] = [
  {
    id: 'col-default-brands',
    title: 'All Saved Brands',
    description: 'Default collection containing all your saved and followed brands.',
    isDefault: true,
    isPrivate: true,
    referenceIds: ['ref-apple', 'ref-linear', 'ref-aestura', 'ref-bluebottle'],
    createdAt: '2026-10-01T00:00:00Z',
    updatedAt: '2026-10-30T10:00:00Z'
  },
  {
    id: 'col-default-references',
    title: 'All Saved',
    description: 'All saved design references and individual inspirations.',
    isDefault: true,
    isPrivate: true,
    referenceIds: ['ref-apple', 'ref-linear', 'ref-aestura', 'ref-bluebottle', 'ref-torriden', 'ref-scarlett'],
    createdAt: '2026-10-01T00:00:00Z',
    updatedAt: '2026-10-30T10:00:00Z'
  },
  {
    id: 'col-skincare',
    title: 'Skincare & Derma Aesthetics',
    description: 'Curated skincare & luxury brand carousel designs.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-aestura', 'ref-torriden', 'ref-scarlett'],
    createdAt: '2026-10-15T08:00:00Z',
    updatedAt: '2026-10-30T10:00:00Z'
  },
  {
    id: 'col-tech',
    title: 'Tech & Modern Product Visuals',
    description: 'Best typography and slide breakdown styles for tech brand marketing.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-linear', 'ref-apple', 'ref-duolingo'],
    createdAt: '2026-10-18T12:00:00Z',
    updatedAt: '2026-10-27T08:00:00Z'
  },
  {
    id: 'col-fashion',
    title: 'Minimalist Editorial & Fashion',
    description: 'Curated fashion editorial layouts and brand lookbooks.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-gentlemonster', 'ref-uniqlo', 'ref-muji'],
    createdAt: '2026-10-20T14:30:00Z',
    updatedAt: '2026-10-28T09:15:00Z'
  },
  {
    id: 'col-coffee',
    title: 'Coffee & Beverage Culture',
    description: 'Specialty coffee packaging, cafe identities, and retail promotions.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-bluebottle', 'ref-kopikenangan'],
    createdAt: '2026-10-22T10:00:00Z',
    updatedAt: '2026-10-29T11:00:00Z'
  },
  {
    id: 'col-fintech',
    title: 'Fintech & Modern Banking',
    description: 'Neobank product updates, financial education, and savings campaigns.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-monzo', 'ref-bankjago'],
    createdAt: '2026-10-24T16:00:00Z',
    updatedAt: '2026-10-30T14:20:00Z'
  },
  {
    id: 'col-homeliving',
    title: 'Home Living & Spatial Design',
    description: 'Interior aesthetic layouts, home decor guides, and spatial lifestyle.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-ikea', 'ref-muji'],
    createdAt: '2026-10-26T11:45:00Z',
    updatedAt: '2026-10-31T08:30:00Z'
  },
  {
    id: 'col-esports',
    title: 'Esports & High-Energy Campaigns',
    description: 'Championship celebration posters, dark mode graphics, and esports merchandise.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-t1', 'ref-fnatic'],
    createdAt: '2026-10-27T15:00:00Z',
    updatedAt: '2026-10-31T17:00:00Z'
  }
];

export const defaultUserProfile: UserProfile = {
  name: 'Alex Creative',
  handle: 'alexcreates',
  email: 'alex@referency.design',
  avatar: '',
  bio: 'Product Designer & Visual Content Creator. Crafting design systems and social carousels.'
};

export const defaultAdminUsers: AdminUser[] = [
  {
    id: 'admin-super',
    name: 'Sarah Connor',
    email: 'superadmin@referency.design',
    role: 'Super Admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80'
  },
  {
    id: 'admin-curator',
    name: 'David Miller',
    email: 'curator@referency.design',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
  }
];
