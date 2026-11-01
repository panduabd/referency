import { ReferenceItem, Collection, UserProfile, AdminUser } from '../types';

export const initialReferences: ReferenceItem[] = [
  {
    id: 'ref-1',
    title: 'Linear Mobile App 2.0 Feature Breakdown Carousel',
    creator: {
      name: 'Linear Team',
      handle: 'linear_app',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
      link: 'https://linear.app'
    },
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Dark Mode', 'Clean Typography', 'Minimalist'],
    colors: ['#0C0D0E', '#5E6AD2', '#DDE1E5'],
    fonts: ['Inter', 'Neue Haas Grotesk'],
    status: 'approved',
    isFeatured: true,
    viewsCount: 3420,
    likesCount: 284,
    createdAt: '2026-10-24T10:00:00Z'
  },
  {
    id: 'ref-2',
    title: 'Raycast Pro Extensions Launch Social Graphics',
    creator: {
      name: 'Raycast',
      handle: 'raycastapp',
      avatar: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&auto=format&fit=crop&q=80',
      link: 'https://raycast.com'
    },
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Dark Mode', 'Bold & Vibrant', 'Brutalist'],
    colors: ['#FF6363', '#111111', '#FFFFFF'],
    fonts: ['Geist Sans', 'JetBrains Mono'],
    status: 'approved',
    isFeatured: true,
    viewsCount: 2190,
    likesCount: 198,
    createdAt: '2026-10-22T08:30:00Z'
  },
  {
    id: 'ref-3',
    title: 'Monzo Travel Banking Visual Identity & Story Flow',
    creator: {
      name: 'Monzo Studio',
      handle: 'monzobank',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Story',
    industry: 'Fintech',
    style: ['Bold & Vibrant', 'Pastel', 'Clean Typography'],
    colors: ['#FF365D', '#14233C', '#F4F6F8'],
    fonts: ['Aeonik Pro', 'Inter'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 1540,
    likesCount: 112,
    createdAt: '2026-10-20T14:15:00Z'
  },
  {
    id: 'ref-4',
    title: 'Acne Studios Autumn/Winter Editorial Layout',
    creator: {
      name: 'Studio M',
      handle: 'studiom_design',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'Fashion',
    style: ['Minimalist', 'Brutalist', 'Monochrome'],
    colors: ['#1C1917', '#E7E5E4', '#78716C'],
    fonts: ['Didot', 'Helvetica Neue'],
    status: 'approved',
    isFeatured: true,
    viewsCount: 4210,
    likesCount: 389,
    createdAt: '2026-10-18T16:00:00Z'
  },
  {
    id: 'ref-5',
    title: 'Oat Milk Sustainable Packaging & Instagram Grid',
    creator: {
      name: 'Minor Figures',
      handle: 'minorfigures',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Single Post',
    industry: 'F&B',
    style: ['Pastel', 'Clean Typography', 'Minimalist'],
    colors: ['#F5EBE0', '#D5BDAF', '#2B2D42'],
    fonts: ['Cooper Black', 'Founders Grotesk'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 980,
    likesCount: 87,
    createdAt: '2026-10-16T11:20:00Z'
  },
  {
    id: 'ref-6',
    title: 'Vercel Ship 2026 Event Keynote Visual Identity',
    creator: {
      name: 'Vercel Design',
      handle: 'vercel',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Dark Mode', 'Brutalist', 'Monochrome'],
    colors: ['#000000', '#FFFFFF', '#737373'],
    fonts: ['Geist Sans', 'Geist Mono'],
    status: 'approved',
    isFeatured: true,
    viewsCount: 5120,
    likesCount: 472,
    createdAt: '2026-10-14T09:00:00Z'
  },
  {
    id: 'ref-7',
    title: 'Headspace Daily Mindfulness Kinetic Reel Series',
    creator: {
      name: 'Headspace Studios',
      handle: 'headspace',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Reel / Motion',
    industry: 'Healthcare',
    style: ['Pastel', 'Minimalist', 'Clean Typography'],
    colors: ['#FF9A3C', '#283747', '#EAECEE'],
    fonts: ['Apercu Pro'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 2310,
    likesCount: 165,
    createdAt: '2026-10-12T13:40:00Z'
  },
  {
    id: 'ref-8',
    title: 'Arc Browser Space Switching Interactive Guide',
    creator: {
      name: 'The Browser Company',
      handle: 'arcinternet',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Bold & Vibrant', 'Clean Typography'],
    colors: ['#FE5F55', '#4F6D7A', '#F7F7F7'],
    fonts: ['Neue Haas Unica', 'Inter'],
    status: 'approved',
    isFeatured: true,
    viewsCount: 3880,
    likesCount: 310,
    createdAt: '2026-10-10T15:20:00Z'
  },
  {
    id: 'ref-9',
    title: 'Nike Running App "Dawn to Dusk" Social Campaign',
    creator: {
      name: 'Wieden+Kennedy',
      handle: 'wk_creative',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Single Post',
    industry: 'E-Commerce',
    style: ['Brutalist', 'Bold & Vibrant'],
    colors: ['#E63946', '#1D3557', '#F1FAEE'],
    fonts: ['Futura Condensed', 'Helvetica'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 4620,
    likesCount: 512,
    createdAt: '2026-10-08T18:00:00Z'
  },
  {
    id: 'ref-10',
    title: 'Notion AI Workspace Infographic Slide Deck',
    creator: {
      name: 'Notion Labs',
      handle: 'notionhq',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Minimalist', 'Monochrome', 'Clean Typography'],
    colors: ['#000000', '#F7F6F3', '#37352F'],
    fonts: ['Lyon Display', 'Inter'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 2980,
    likesCount: 230,
    createdAt: '2026-10-06T12:00:00Z'
  },
  {
    id: 'ref-11',
    title: 'Aesop Botanicals Architectural Product Story',
    creator: {
      name: 'Aesop Design',
      handle: 'aesopskincare',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Story',
    industry: 'E-Commerce',
    style: ['Minimalist', 'Pastel', 'Clean Typography'],
    colors: ['#3E2723', '#D7CCC8', '#F5F5F5'],
    fonts: ['Suisse Int’l', 'Garamond'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 1870,
    likesCount: 142,
    createdAt: '2026-10-04T09:30:00Z'
  },
  {
    id: 'ref-12',
    title: 'Pitch 2.0 Collaborative Slide Decks Announcement',
    creator: {
      name: 'Pitch Studio',
      handle: 'pitch',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'SaaS',
    style: ['Bold & Vibrant', 'Clean Typography'],
    colors: ['#5634FF', '#FFDF00', '#18181B'],
    fonts: ['Circular Std', 'Inter'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 2650,
    likesCount: 219,
    createdAt: '2026-10-02T16:45:00Z'
  },
  {
    id: 'ref-13',
    title: 'Blue Bottle Coffee Ceramic Series Visual Diary',
    creator: {
      name: 'Blue Bottle Studio',
      handle: 'bluebottle',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Single Post',
    industry: 'F&B',
    style: ['Minimalist', 'Monochrome'],
    colors: ['#0071CE', '#E8EEF5', '#2C2C2C'],
    fonts: ['Apercu Mono', 'Century Gothic'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 1320,
    likesCount: 94,
    createdAt: '2026-09-30T10:10:00Z'
  },
  {
    id: 'ref-14',
    title: 'Ramp Corporate Cards Financial Automation Stories',
    creator: {
      name: 'Ramp',
      handle: 'tryramp',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Story',
    industry: 'Fintech',
    style: ['Dark Mode', 'Clean Typography'],
    colors: ['#2ECC71', '#1A1A1A', '#FAFAFA'],
    fonts: ['Inter', 'Aeonik'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 1750,
    likesCount: 138,
    createdAt: '2026-09-28T14:30:00Z'
  },
  {
    id: 'ref-15',
    title: 'Kith Summer Lookbook Minimalist Typographic Reel',
    creator: {
      name: 'Ronnie Fieg',
      handle: 'kith',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Reel / Motion',
    industry: 'Fashion',
    style: ['Brutalist', 'Monochrome', 'Minimalist'],
    colors: ['#111111', '#ECEBE9', '#666666'],
    fonts: ['Helvetica Neue Bold'],
    status: 'approved',
    isFeatured: false,
    viewsCount: 3100,
    likesCount: 280,
    createdAt: '2026-09-25T17:15:00Z'
  },
  // Pending submissions for Admin Curation testing
  {
    id: 'ref-pending-1',
    title: 'Modern Coffee Roasters Visual Identity Proposal',
    creator: {
      name: 'Budi Santoso',
      handle: 'budidesigns',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Single Post',
    industry: 'F&B',
    style: ['Minimalist', 'Pastel'],
    colors: ['#6F4E37', '#F5F5DC', '#333333'],
    fonts: ['Inter'],
    status: 'pending',
    isFeatured: false,
    createdAt: '2026-10-31T09:00:00Z'
  },
  {
    id: 'ref-pending-2',
    title: 'AI Prompt Engineering Cheat Sheet Carousel',
    creator: {
      name: 'Maya Putri',
      handle: 'mayacreates',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Carousel',
    industry: 'Creator',
    style: ['Dark Mode', 'Bold & Vibrant'],
    colors: ['#0F172A', '#818CF8', '#38BDF8'],
    fonts: ['JetBrains Mono', 'Inter'],
    status: 'pending',
    isFeatured: false,
    createdAt: '2026-10-31T11:30:00Z'
  },
  // Rejected submissions for Admin testing
  {
    id: 'ref-rejected-1',
    title: 'Low Resolution Brand Guideline Template',
    creator: {
      name: 'Spam Submitter',
      handle: 'spamtest',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80'
    ],
    format: 'Single Post',
    industry: 'Agency',
    style: ['Brutalist'],
    colors: ['#FF0000', '#000000'],
    fonts: ['Arial'],
    status: 'rejected',
    isFeatured: false,
    createdAt: '2026-10-29T10:00:00Z'
  }
];

export const initialCollections: Collection[] = [
  {
    id: 'col-default',
    title: 'All Saved References',
    description: 'Default collection containing all your bookmarked design inspirations.',
    isDefault: true,
    isPrivate: true,
    referenceIds: ['ref-1', 'ref-2', 'ref-4'],
    createdAt: '2026-10-01T00:00:00Z',
    updatedAt: '2026-10-24T10:00:00Z'
  },
  {
    id: 'col-saas',
    title: 'SaaS Carousel Inspo',
    description: 'Best typography and slide breakdown styles for tech startups.',
    isDefault: false,
    isPrivate: false,
    referenceIds: ['ref-1', 'ref-2', 'ref-6', 'ref-8'],
    createdAt: '2026-10-15T08:00:00Z',
    updatedAt: '2026-10-22T08:30:00Z'
  },
  {
    id: 'col-darkmode',
    title: 'Minimalist & Dark Aesthetic',
    description: 'Clean dark mode reference for mobile app launch graphics.',
    isDefault: false,
    isPrivate: true,
    referenceIds: ['ref-1', 'ref-6', 'ref-10'],
    createdAt: '2026-10-18T12:00:00Z',
    updatedAt: '2026-10-20T15:00:00Z'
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
