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
      logoBg: '#111827',
      logoTextColor: '#FFFFFF',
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
      logoBg: '#EF4444',
      logoTextColor: '#FFFFFF',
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
      logoTextColor: '#FFCC00',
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
      logoText: 'MJ',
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
      logoBg: '#E11D48',
      logoTextColor: '#FFFFFF',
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

// Reuse local gray assets while giving every mock post its own stable ID.
// Keep original IDs for saved collections and the admin curation queue.
const approvedSeeds = seedReferences.filter((reference) => reference.status === 'approved');
const additionalBrands: Array<{ name: string; category: ReferenceItem['category']; logoText: string }> = [
  { name: 'Gojek', category: 'Services', logoText: 'GJ' },
  { name: 'Grab', category: 'Services', logoText: 'GR' },
  { name: 'Pentagram', category: 'Creative Agency', logoText: 'PG' },
  { name: 'Studio Dumbar', category: 'Creative Agency', logoText: 'SD' },
  { name: 'WWF', category: 'Organisation', logoText: 'WW' },
  { name: 'UNICEF', category: 'Organisation', logoText: 'UN' },
  { name: 'Nike', category: 'Sport', logoText: 'NK' },
  { name: 'Adidas', category: 'Sport', logoText: 'AD' },
  { name: 'Garuda Indonesia', category: 'Transportation', logoText: 'GA' },
  { name: 'Traveloka', category: 'Transportation', logoText: 'TV' },
  { name: 'Perplexity', category: 'Artificial Intelligence', logoText: 'PX' },
  { name: 'Claude', category: 'Artificial Intelligence', logoText: 'CL' },
];
const mockTemplates: ReferenceItem[] = [
  ...approvedSeeds,
  ...additionalBrands.map((brand) => ({
    ...approvedSeeds[0],
    brand,
    category: brand.category,
    industry: brand.category,
    title: `${brand.name} visual identity`,
    creator: { name: `${brand.name} Studio`, handle: brand.name.toLowerCase().replace(/\s/g, ''), avatar: '' },
  })),
];

export const initialReferences: ReferenceItem[] = [
  ...seedReferences,
  ...Array.from({ length: 640 - approvedSeeds.length }, (_, index): ReferenceItem => {
    const template = mockTemplates[index % mockTemplates.length];
    const edition = Math.floor(index / mockTemplates.length) + 1;
    return {
      ...template,
      id: `ref-mock-${index + 1}`,
      title: `${template.title} — collection ${edition}`,
      likesCount: Math.max(0, (template.likesCount || 0) - edition * 13),
      viewsCount: (template.viewsCount || 0) + index * 17,
      isNew: false,
      isFeatured: false,
      createdAt: new Date(Date.UTC(2026, 9, 31) - index * 3_600_000).toISOString(),
    };
  }),
];

export const initialCollections: Collection[] = [
  {
    id: 'col-default',
    title: 'All Saved References',
    description: 'Default collection containing all your bookmarked brand inspirations.',
    isDefault: true,
    isPrivate: true,
    referenceIds: ['ref-aestura', 'ref-torriden', 'ref-scarlett', 'ref-linear'],
    createdAt: '2026-10-01T00:00:00Z',
    updatedAt: '2026-10-30T10:00:00Z'
  },
  {
    id: 'col-skincare',
    title: 'Skincare & Derma Aesthetics',
    description: 'Curated Korean & Indonesian skincare brand carousel designs.',
    isDefault: false,
    isPrivate: false,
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
    referenceIds: ['ref-linear', 'ref-apple'],
    createdAt: '2026-10-18T12:00:00Z',
    updatedAt: '2026-10-27T08:00:00Z'
  }
];

export const defaultUserProfile: UserProfile = {
  name: 'Alex Creative',
  handle: 'alexcreates',
  email: 'alex@referency.design',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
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
