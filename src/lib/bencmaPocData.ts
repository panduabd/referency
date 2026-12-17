import { ReferenceCategory, ReferenceItem } from '../types';

export interface PocMediaFile {
  kind: 'post' | 'story';
  filename: string;
  relativePath: string;
  publicUrl: string;
}

export interface BencmaPocItem extends ReferenceItem {
  pocMeta: {
    bencmaSlug: string;
    categorySlug: string;
    logoFile: string;
    logoRelativePath: string;
    postFile: string;
    mediaFiles: PocMediaFile[];
    bencmaProOnly: boolean;
  };
}

export const BENCMA_POC_CATEGORIES: ReferenceCategory[] = [
  'Skincare & Beauty',
  'Finance',
  'F&B',
  'Tech',
  'Fashion & Lifestyle',
  'Home & Living',
  'Services',
  'Creative Agency',
  'Education',
  'Organisation',
  'Esport',
  'Sport',
  'Transportation',
];

interface RawPocSeed {
  id: string;
  brandName: string;
  slug: string;
  description: string;
  category: ReferenceCategory;
  categorySlug: string;
  igHandle: string;
  title: string;
  style: string[];
  colors: string[];
  isNew?: boolean;
  bencmaProOnly?: boolean;
}

const RAW_SEEDS: RawPocSeed[] = [
  // Skincare & Beauty
  {
    id: 'poc-001',
    brandName: 'Brighty',
    slug: 'brighty',
    description: 'Indonesian brightening body care brand focused on underarm and sensitive skin treatments.',
    category: 'Skincare & Beauty',
    categorySlug: 'skincare-beauty',
    igHandle: 'brighty.id',
    title: 'Brighty — Skincare Product Showcase Feed',
    style: ['Clean', 'Product Focus', 'Pastel'],
    colors: ['#F8F5F2', '#E8D5E8', '#1F2937'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-002',
    brandName: 'Kalale',
    slug: 'kalale',
    description: 'Modern daily skincare brand blending botanical extracts with minimalist visual storytelling.',
    category: 'Skincare & Beauty',
    categorySlug: 'skincare-beauty',
    igHandle: 'kalale.official',
    title: 'Kalale — Minimalist Beauty Editorial Post',
    style: ['Minimalist', 'Editorial', 'Soft Tone'],
    colors: ['#FAF8F5', '#D6C7B2', '#262626'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-003',
    brandName: 'Aestura',
    slug: 'aestura',
    description: 'Korean medical-grade derma cosmetic brand providing clinically tested skin barrier care.',
    category: 'Skincare & Beauty',
    categorySlug: 'skincare-beauty',
    igHandle: 'aestura_official',
    title: 'Aestura — Derma Barrier Care Campaign',
    style: ['Clinical', 'Clean', 'Typography'],
    colors: ['#FFFFFF', '#0284C7', '#0F172A'],
    bencmaProOnly: true,
  },

  // Finance
  {
    id: 'poc-004',
    brandName: 'ACB Bank',
    slug: 'acb-bank',
    description: 'Leading Vietnamese commercial bank delivering modern digital banking and financial services.',
    category: 'Finance',
    categorySlug: 'finance',
    igHandle: 'acbbank.official',
    title: 'ACB Bank — Digital Banking Visual Campaign',
    style: ['Corporate', 'Bold Type', 'Modern'],
    colors: ['#005BAA', '#FFFFFF', '#0F172A'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-005',
    brandName: 'FLOQ',
    slug: 'floq',
    description: 'Modern fintech platform simplifying personal finance management with clear visual communication.',
    category: 'Finance',
    categorySlug: 'finance',
    igHandle: 'floq.finance',
    title: 'FLOQ — Fintech Product Feature Highlight',
    style: ['UI Mockup', 'Clean', 'Geometric'],
    colors: ['#111827', '#10B981', '#F3F4F6'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-006',
    brandName: 'Nubank',
    slug: 'nubank',
    description: 'Global digital banking pioneer known for vibrant purple branding and human-centric design.',
    category: 'Finance',
    categorySlug: 'finance',
    igHandle: 'nubank',
    title: 'Nubank — Vibrant Purple Brand Storytelling',
    style: ['Bold Color', 'Brand Identity', 'Minimalist'],
    colors: ['#820AD1', '#FFFFFF', '#191919'],
    bencmaProOnly: true,
  },

  // F&B
  {
    id: 'poc-007',
    brandName: 'Pizza Hut Vietnam',
    slug: 'pizza-hut-vietnam',
    description: 'Quick-service pizza brand crafting high-energy promotional visuals and appetizing food photography.',
    category: 'F&B',
    categorySlug: 'fnb',
    igHandle: 'pizzahutvn',
    title: 'Pizza Hut Vietnam — Seasonal Menu Promo',
    style: ['Food Photography', 'Promotional', 'Bold Type'],
    colors: ['#EE3124', '#FFF7ED', '#1C1917'],
    isNew: true,
    bencmaProOnly: false,
  },
  {
    id: 'poc-008',
    brandName: 'Selamat Wafer',
    slug: 'selamat-wafer',
    description: 'Beloved Indonesian chocolate wafer snack brand featuring playful and vibrant social content.',
    category: 'F&B',
    categorySlug: 'fnb',
    igHandle: 'selamatwafer',
    title: 'Selamat Wafer — Playful Snack Packaging Feed',
    style: ['Playful', 'Product Focus', 'Vibrant'],
    colors: ['#5C2D16', '#F59E0B', '#FEF3C7'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-009',
    brandName: 'Krispy Kreme Qatar',
    slug: 'krispy-kreme-qatar',
    description: 'Iconic doughnut and coffee house sharing festive limited-edition treats and bold graphics.',
    category: 'F&B',
    categorySlug: 'fnb',
    igHandle: 'krispykremeqatar',
    title: 'Krispy Kreme Qatar — Limited Edition Treat Post',
    style: ['Food Photography', 'Vibrant', 'Campaign'],
    colors: ['#00704A', '#D9272E', '#FFFFFF'],
    bencmaProOnly: true,
  },

  // Tech
  {
    id: 'poc-010',
    brandName: 'Sony Audio',
    slug: 'sony-audio',
    description: 'Consumer audio innovator showcasing premium headphones and speakers with sleek studio lighting.',
    category: 'Tech',
    categorySlug: 'tech',
    igHandle: 'sonyaudio',
    title: 'Sony Audio — Studio Hardware Showcase',
    style: ['Dark Mode', 'Product Focus', 'Sleek'],
    colors: ['#0A0A0A', '#E5E7EB', '#3B82F6'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-011',
    brandName: 'Prolink',
    slug: 'prolink',
    description: 'Data communication and smart tech hardware brand delivering informative product graphics.',
    category: 'Tech',
    categorySlug: 'tech',
    igHandle: 'prolink.official',
    title: 'Prolink — Smart Connectivity Feature Post',
    style: ['Tech', 'Informative', 'Clean'],
    colors: ['#0F172A', '#2563EB', '#F8FAFC'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-012',
    brandName: 'Lovable',
    slug: 'lovable',
    description: 'AI-powered software engineering platform with expressive gradients and crisp product announcements.',
    category: 'Tech',
    categorySlug: 'tech',
    igHandle: 'lovable.dev',
    title: 'Lovable — AI Product Launch Announcement',
    style: ['Gradient', 'Modern SaaS', 'Typography'],
    colors: ['#18181B', '#EC4899', '#6366F1'],
    bencmaProOnly: true,
  },

  // Fashion & Lifestyle
  {
    id: 'poc-013',
    brandName: 'Tiffany and Co',
    slug: 'tiffany-and-co',
    description: 'Luxury jewelry house renowned for timeless editorial photography and signature robin-egg blue.',
    category: 'Fashion & Lifestyle',
    categorySlug: 'fashion-lifestyle',
    igHandle: 'tiffanyandco',
    title: 'Tiffany & Co — Luxury Jewelry Editorial',
    style: ['Luxury', 'Editorial', 'Minimalist'],
    colors: ['#81D8D0', '#FFFFFF', '#111111'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-014',
    brandName: 'Shokz USA',
    slug: 'shokz-usa',
    description: 'Open-ear sports headphone brand blending active lifestyle photography with bold typography.',
    category: 'Fashion & Lifestyle',
    categorySlug: 'fashion-lifestyle',
    igHandle: 'shokzusa',
    title: 'Shokz USA — Active Lifestyle Campaign',
    style: ['Lifestyle', 'Action', 'Bold Type'],
    colors: ['#F97316', '#111827', '#F9FAFB'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-015',
    brandName: 'Tome Ame',
    slug: 'tome-ame',
    description: 'Contemporary lifestyle label curating warm aesthetic photography and refined brand grids.',
    category: 'Fashion & Lifestyle',
    categorySlug: 'fashion-lifestyle',
    igHandle: 'tomeame',
    title: 'Tome Ame — Warm Aesthetic Lookbook',
    style: ['Editorial', 'Warm Tone', 'Minimalist'],
    colors: ['#EDE7DF', '#7C6A58', '#1F1D1B'],
    bencmaProOnly: true,
  },

  // Home & Living
  {
    id: 'poc-016',
    brandName: 'MUJI',
    slug: 'muji',
    description: 'Japanese minimalist household and lifestyle brand emphasizing functional simplicity and natural textures.',
    category: 'Home & Living',
    categorySlug: 'home-living',
    igHandle: 'muji_global',
    title: 'MUJI — Functional Minimalist Living Grid',
    style: ['Minimalist', 'Neutral', 'Product Focus'],
    colors: ['#F5F3EF', '#7F0019', '#2E2E2E'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-017',
    brandName: 'IKEA Korea',
    slug: 'ikea-korea',
    description: 'Scandinavian home furnishing leader showcasing practical room styling and clean price callouts.',
    category: 'Home & Living',
    categorySlug: 'home-living',
    igHandle: 'ikeakr',
    title: 'IKEA Korea — Modular Interior Inspiration',
    style: ['Interior', 'Clean', 'Catalog'],
    colors: ['#0058A3', '#FFDB00', '#FFFFFF'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-018',
    brandName: 'Dekoruma',
    slug: 'dekoruma',
    description: 'Indonesian home and living platform sharing Japandi interior inspiration and furniture highlights.',
    category: 'Home & Living',
    categorySlug: 'home-living',
    igHandle: 'dekoruma',
    title: 'Dekoruma — Japandi Home Styling Post',
    style: ['Interior', 'Warm Tone', 'Informative'],
    colors: ['#0EA5A4', '#FAF5EE', '#334155'],
    bencmaProOnly: true,
  },

  // Services
  {
    id: 'poc-019',
    brandName: 'Target Logistics',
    slug: 'target-logistics',
    description: 'Freight and logistics service provider presenting structured B2B service highlights on social media.',
    category: 'Services',
    categorySlug: 'services',
    igHandle: 'targetlogistics',
    title: 'Target Logistics — B2B Service Overview',
    style: ['Corporate', 'Structured', 'Bold Type'],
    colors: ['#1E3A8A', '#EF4444', '#F8FAFC'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-020',
    brandName: 'Watr',
    slug: 'watr',
    description: 'Modern utility and service brand utilizing crisp typography and refreshing aquatic color palettes.',
    category: 'Services',
    categorySlug: 'services',
    igHandle: 'watr.official',
    title: 'Watr — Clean Service Brand Visual',
    style: ['Clean', 'Minimalist', 'Typography'],
    colors: ['#0284C7', '#E0F2FE', '#0F172A'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-021',
    brandName: 'YAS Printing Indonesia',
    slug: 'yas-printing-indonesia',
    description: 'Commercial printing and packaging specialist showcasing print finishes and production craft.',
    category: 'Services',
    categorySlug: 'services',
    igHandle: 'yasprinting.id',
    title: 'YAS Printing — Print Craft & Packaging Showcase',
    style: ['Product Focus', 'Craft', 'Informative'],
    colors: ['#18181B', '#F59E0B', '#FFFFFF'],
    bencmaProOnly: true,
  },

  // Creative Agency
  {
    id: 'poc-022',
    brandName: 'Billa Creative',
    slug: 'billa-creative',
    description: 'Independent creative agency sharing bold brand identity case studies and kinetic typography.',
    category: 'Creative Agency',
    categorySlug: 'creative-agency',
    igHandle: 'billacreative',
    title: 'Billa Creative — Agency Portfolio Case Study',
    style: ['Typography', 'Editorial', 'Bold Color'],
    colors: ['#111111', '#EAB308', '#F4F4F5'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-023',
    brandName: 'Dimensi Studio',
    slug: 'dimensi-studio',
    description: 'Design studio specializing in visual systems, packaging direction, and contemporary layouts.',
    category: 'Creative Agency',
    categorySlug: 'creative-agency',
    igHandle: 'dimensistudio',
    title: 'Dimensi Studio — Visual Identity Grid',
    style: ['Swiss Grid', 'Typography', 'Minimalist'],
    colors: ['#09090B', '#F4F4F5', '#EF4444'],
    bencmaProOnly: true,
  },

  // Education
  {
    id: 'poc-024',
    brandName: 'Pahamify',
    slug: 'pahamify',
    description: 'Indonesian edtech platform turning exam prep into fun, illustrated visual study carousels.',
    category: 'Education',
    categorySlug: 'education',
    igHandle: 'pahamify',
    title: 'Pahamify — Illustrated Study Tips Carousel',
    style: ['Illustration', 'Playful', 'Educational'],
    colors: ['#2563EB', '#FACC15', '#FFFFFF'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-025',
    brandName: 'Faculty of Fine Arts and Design - Sebelas Maret University',
    slug: 'fsrd-uns',
    description: 'Academic art and design faculty sharing exhibition posters, announcements, and student works.',
    category: 'Education',
    categorySlug: 'education',
    igHandle: 'fsrduns',
    title: 'FSRD UNS — Exhibition & Academic Poster',
    style: ['Poster', 'Editorial', 'Typography'],
    colors: ['#1E293B', '#F97316', '#F8FAFC'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-026',
    brandName: 'Ruang Guru',
    slug: 'ruang-guru',
    description: 'Southeast Asia edtech leader creating high-clarity infographic posts for students.',
    category: 'Education',
    categorySlug: 'education',
    igHandle: 'ruangguru',
    title: 'Ruang Guru — Student Infographic Post',
    style: ['Infographic', 'Vibrant', 'Educational'],
    colors: ['#06B6D4', '#0F172A', '#FFFFFF'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-027',
    brandName: 'Rubrik Grafis',
    slug: 'rubrik-grafis',
    description: 'Indonesian graphic design media publishing typography tips, layout breakdowns, and design critiques.',
    category: 'Education',
    categorySlug: 'education',
    igHandle: 'rubrikgrafis',
    title: 'Rubrik Grafis — Graphic Design Breakdown',
    style: ['Swiss Grid', 'Typography', 'Educational'],
    colors: ['#171717', '#FAFAFA', '#DC2626'],
    bencmaProOnly: true,
  },

  // Organisation
  {
    id: 'poc-028',
    brandName: 'AYS',
    slug: 'ays',
    description: 'Youth-led organisation producing energetic event announcements and community highlight graphics.',
    category: 'Organisation',
    categorySlug: 'organisation',
    igHandle: 'ays.org',
    title: 'AYS — Community Event Announcement',
    style: ['Modern', 'Community', 'Bold Type'],
    colors: ['#0F172A', '#38BDF8', '#FFFFFF'],
    isNew: true,
    bencmaProOnly: false,
  },
  {
    id: 'poc-029',
    brandName: 'IMM Al-Farabi',
    slug: 'imm-al-farabi',
    description: 'Student organisation at Muhammadiyah University of Jember sharing structured editorial feeds.',
    category: 'Organisation',
    categorySlug: 'organisation',
    igHandle: 'imm.alfarabi',
    title: 'IMM Al-Farabi — Organisational Editorial Post',
    style: ['Editorial', 'Structured', 'Announcement'],
    colors: ['#991B1B', '#FFFFFF', '#1F2937'],
    bencmaProOnly: true,
  },

  // Esport
  {
    id: 'poc-030',
    brandName: 'Team Liquid',
    slug: 'team-liquid',
    description: 'Global esports powerhouse producing high-impact matchday graphics and roster announcements.',
    category: 'Esport',
    categorySlug: 'esport',
    igHandle: 'teamliquid',
    title: 'Team Liquid — Matchday Graphic Design',
    style: ['Dark Mode', 'Dynamic', 'Sports Graphics'],
    colors: ['#0A192F', '#38BDF8', '#FFFFFF'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-031',
    brandName: 'G2 Esports',
    slug: 'g2-esports',
    description: 'European esports brand known for edgy, meme-ready visual direction and crisp dark aesthetics.',
    category: 'Esport',
    categorySlug: 'esport',
    igHandle: 'g2esports',
    title: 'G2 Esports — Roster & Tournament Visual',
    style: ['Dark Mode', 'Edgy', 'Bold Type'],
    colors: ['#000000', '#EF4444', '#FFFFFF'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-032',
    brandName: 'BOOM Esports',
    slug: 'boom-esports',
    description: 'Southeast Asian esports organisation delivering punchy match results and player spotlight art.',
    category: 'Esport',
    categorySlug: 'esport',
    igHandle: 'boomesportsid',
    title: 'BOOM Esports — Player Spotlight Graphic',
    style: ['High Contrast', 'Dynamic', 'Dark Mode'],
    colors: ['#111111', '#DC2626', '#F59E0B'],
    bencmaProOnly: true,
  },
  {
    id: 'poc-033',
    brandName: 'Alter Ego eSports',
    slug: 'alter-ego-esports',
    description: 'Indonesian esports team crafting bold tournament promos and dramatic player photography.',
    category: 'Esport',
    categorySlug: 'esport',
    igHandle: 'alteregoesports',
    title: 'Alter Ego eSports — Tournament Hype Visual',
    style: ['Dark Mode', 'Bold Type', 'Action'],
    colors: ['#18181B', '#E11D48', '#F4F4F5'],
    bencmaProOnly: true,
  },

  // Sport
  {
    id: 'poc-034',
    brandName: 'Persija',
    slug: 'persija',
    description: 'Jakarta professional football club showcasing iconic matchday posters and supporter culture.',
    category: 'Sport',
    categorySlug: 'sport',
    igHandle: 'persija',
    title: 'Persija — Matchday Poster & Club Visual',
    style: ['Sports Graphics', 'Bold Color', 'Action'],
    colors: ['#EA580C', '#DC2626', '#111827'],
    bencmaProOnly: true,
  },

  // Transportation
  {
    id: 'poc-035',
    brandName: 'Green SM',
    slug: 'green-sm',
    description: 'All-electric ride-hailing service promoting eco-friendly urban mobility with fresh cyan visuals.',
    category: 'Transportation',
    categorySlug: 'transportation',
    igHandle: 'greensm.official',
    title: 'Green SM — Electric Mobility Campaign',
    style: ['Clean', 'Modern', 'Brand Campaign'],
    colors: ['#00B8A9', '#FFFFFF', '#0F172A'],
    bencmaProOnly: true,
  },
];

const FOUR_POST_SLUGS = new Set([
  'brighty',
  'pizza-hut-vietnam',
  'krispy-kreme-qatar',
  'sony-audio',
  'target-logistics',
  'watr',
  'ays',
]);

export const BENCMA_POC_ITEMS: BencmaPocItem[] = RAW_SEEDS.map((seed, idx) => {
  const logoRelativePath = `logos/${seed.categorySlug}/${seed.slug}-logo.webp`;
  const logoFile = `/poc-bencma/${logoRelativePath}`;

  const isFourPosts = FOUR_POST_SLUGS.has(seed.slug);
  const mediaFiles: PocMediaFile[] = isFourPosts
    ? [1, 2, 3, 4].map((n) => {
        const filename = `${seed.slug}-post-0${n}.webp`;
        const relativePath = `posts/${seed.categorySlug}/${filename}`;
        return { kind: 'post', filename, relativePath, publicUrl: `/poc-bencma/${relativePath}` };
      })
    : [
        { kind: 'post', filename: `${seed.slug}-post-01.webp`, relativePath: `posts/${seed.categorySlug}/${seed.slug}-post-01.webp`, publicUrl: `/poc-bencma/posts/${seed.categorySlug}/${seed.slug}-post-01.webp` },
        { kind: 'post', filename: `${seed.slug}-post-02.webp`, relativePath: `posts/${seed.categorySlug}/${seed.slug}-post-02.webp`, publicUrl: `/poc-bencma/posts/${seed.categorySlug}/${seed.slug}-post-02.webp` },
        { kind: 'story', filename: `${seed.slug}-story-01.webp`, relativePath: `posts/${seed.categorySlug}/${seed.slug}-story-01.webp`, publicUrl: `/poc-bencma/posts/${seed.categorySlug}/${seed.slug}-story-01.webp` },
        { kind: 'story', filename: `${seed.slug}-story-02.webp`, relativePath: `posts/${seed.categorySlug}/${seed.slug}-story-02.webp`, publicUrl: `/poc-bencma/posts/${seed.categorySlug}/${seed.slug}-story-02.webp` },
      ];

  const postFile = mediaFiles[0].publicUrl;
  const initials = seed.brandName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return {
    id: seed.id,
    title: seed.title,
    brandId: `brand-${seed.slug}`,
    brand: {
      id: `brand-${seed.slug}`,
      name: seed.brandName,
      description: seed.description,
      category: seed.category,
      logoText: initials,
      logoBg: seed.colors[0] || '#0F172A',
      logoTextColor: '#FFFFFF',
      logoUrl: logoFile,
      status: 'Disetujui',
      instagramAccount: {
        username: seed.igHandle,
        connectedAt: '2026-12-17T08:00:00Z',
        autoResyncEnabled: true,
        lastSyncAt: '2026-12-17T08:30:00Z',
      },
      createdAt: '2026-12-17T08:00:00Z',
      updatedAt: '2026-12-17T08:30:00Z',
    },
    creator: {
      name: seed.brandName,
      handle: `@${seed.igHandle}`,
      avatar: logoFile,
      link: `https://bencma.com/brand/${seed.slug}/posts`,
    },
    coverImage: postFile,
    images: mediaFiles.map((m) => m.publicUrl),
    format: 'Single Post',
    contentType: 'Grid',
    source: 'Sync Instagram',
    sourceUrl: `https://bencma.com/brand/${seed.slug}/posts`,
    industry: seed.category,
    category: seed.category,
    style: seed.style,
    colors: seed.colors,
    status: 'Disetujui',
    isNew: Boolean(seed.isNew),
    slideCount: mediaFiles.length,
    createdAt: new Date(Date.UTC(2026, 11, 17, 8, 30 - idx)).toISOString(),
    pocMeta: {
      bencmaSlug: seed.slug,
      categorySlug: seed.categorySlug,
      logoFile,
      logoRelativePath,
      postFile,
      mediaFiles,
      bencmaProOnly: Boolean(seed.bencmaProOnly),
    },
  };
});
