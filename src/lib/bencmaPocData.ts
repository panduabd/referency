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

export const BENCMA_POC_ITEMS: BencmaPocItem[] = [
  {
    "id": "poc-001",
    "title": "Brighty — Skincare & Beauty Visual Reference",
    "brandId": "brand-brighty",
    "brand": {
      "id": "brand-brighty",
      "name": "Brighty",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "B",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/brighty-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "brighty",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Brighty",
      "handle": "@brighty",
      "avatar": "/poc-bencma/logos/skincare-beauty/brighty-logo.webp",
      "link": "https://bencma.com/brand/brighty/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/brighty-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/brighty-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/brighty-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/brighty-post-03.webp",
      "/poc-bencma/posts/skincare-beauty/brighty-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/brighty/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "brighty",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/brighty-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/brighty-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/brighty-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "brighty-post-01.webp",
          "relativePath": "posts/skincare-beauty/brighty-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/brighty-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "brighty-post-02.webp",
          "relativePath": "posts/skincare-beauty/brighty-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/brighty-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "brighty-post-03.webp",
          "relativePath": "posts/skincare-beauty/brighty-post-03.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/brighty-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "brighty-post-04.webp",
          "relativePath": "posts/skincare-beauty/brighty-post-04.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/brighty-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-002",
    "title": "Kalale — Skincare & Beauty Visual Reference",
    "brandId": "brand-kalale",
    "brand": {
      "id": "brand-kalale",
      "name": "Kalale",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "K",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/kalale-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "kalale",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Kalale",
      "handle": "@kalale",
      "avatar": "/poc-bencma/logos/skincare-beauty/kalale-logo.webp",
      "link": "https://bencma.com/brand/kalale/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/kalale-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/kalale-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/kalale-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/kalale-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/kalale-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/kalale/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "kalale",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/kalale-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/kalale-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/kalale-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "kalale-post-01.webp",
          "relativePath": "posts/skincare-beauty/kalale-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/kalale-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "kalale-post-02.webp",
          "relativePath": "posts/skincare-beauty/kalale-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/kalale-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "kalale-story-01.webp",
          "relativePath": "posts/skincare-beauty/kalale-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/kalale-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "kalale-story-02.webp",
          "relativePath": "posts/skincare-beauty/kalale-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/kalale-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-003",
    "title": "Aestura — Skincare & Beauty Visual Reference",
    "brandId": "brand-aestura",
    "brand": {
      "id": "brand-aestura",
      "name": "Aestura",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "A",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/aestura-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "aestura",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Aestura",
      "handle": "@aestura",
      "avatar": "/poc-bencma/logos/skincare-beauty/aestura-logo.webp",
      "link": "https://bencma.com/brand/aestura/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/aestura-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/aestura-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/aestura-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/aestura-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/aestura-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/aestura/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "aestura",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/aestura-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/aestura-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/aestura-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "aestura-post-01.webp",
          "relativePath": "posts/skincare-beauty/aestura-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/aestura-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "aestura-post-02.webp",
          "relativePath": "posts/skincare-beauty/aestura-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/aestura-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "aestura-story-01.webp",
          "relativePath": "posts/skincare-beauty/aestura-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/aestura-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "aestura-story-02.webp",
          "relativePath": "posts/skincare-beauty/aestura-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/aestura-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-004",
    "title": "Torriden — Skincare & Beauty Visual Reference",
    "brandId": "brand-torriden",
    "brand": {
      "id": "brand-torriden",
      "name": "Torriden",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "T",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/torriden-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "torriden",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Torriden",
      "handle": "@torriden",
      "avatar": "/poc-bencma/logos/skincare-beauty/torriden-logo.webp",
      "link": "https://bencma.com/brand/torriden/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/torriden-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/torriden-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/torriden-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/torriden-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/torriden-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/torriden/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "torriden",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/torriden-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/torriden-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/torriden-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "torriden-post-01.webp",
          "relativePath": "posts/skincare-beauty/torriden-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/torriden-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "torriden-post-02.webp",
          "relativePath": "posts/skincare-beauty/torriden-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/torriden-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "torriden-story-01.webp",
          "relativePath": "posts/skincare-beauty/torriden-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/torriden-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "torriden-story-02.webp",
          "relativePath": "posts/skincare-beauty/torriden-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/torriden-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-005",
    "title": "SCARLETT — Skincare & Beauty Visual Reference",
    "brandId": "brand-scarlett",
    "brand": {
      "id": "brand-scarlett",
      "name": "SCARLETT",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "S",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/scarlett-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "scarlett",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "SCARLETT",
      "handle": "@scarlett",
      "avatar": "/poc-bencma/logos/skincare-beauty/scarlett-logo.webp",
      "link": "https://bencma.com/brand/scarlett/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/scarlett-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/scarlett-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/scarlett-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/scarlett-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/scarlett-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/scarlett/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "scarlett",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/scarlett-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/scarlett-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/scarlett-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "scarlett-post-01.webp",
          "relativePath": "posts/skincare-beauty/scarlett-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/scarlett-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "scarlett-post-02.webp",
          "relativePath": "posts/skincare-beauty/scarlett-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/scarlett-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "scarlett-story-01.webp",
          "relativePath": "posts/skincare-beauty/scarlett-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/scarlett-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "scarlett-story-02.webp",
          "relativePath": "posts/skincare-beauty/scarlett-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/scarlett-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-006",
    "title": "Finally Found You! — Skincare & Beauty Visual Reference",
    "brandId": "brand-finally-found-you",
    "brand": {
      "id": "brand-finally-found-you",
      "name": "Finally Found You!",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "FF",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/finally-found-you-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "finally.found.you",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Finally Found You!",
      "handle": "@finally.found.you",
      "avatar": "/poc-bencma/logos/skincare-beauty/finally-found-you-logo.webp",
      "link": "https://bencma.com/brand/finally-found-you/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/finally-found-you-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/finally-found-you-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/finally-found-you-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/finally-found-you-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/finally-found-you-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/finally-found-you/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "finally-found-you",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/finally-found-you-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/finally-found-you-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/finally-found-you-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "finally-found-you-post-01.webp",
          "relativePath": "posts/skincare-beauty/finally-found-you-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/finally-found-you-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "finally-found-you-post-02.webp",
          "relativePath": "posts/skincare-beauty/finally-found-you-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/finally-found-you-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "finally-found-you-story-01.webp",
          "relativePath": "posts/skincare-beauty/finally-found-you-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/finally-found-you-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "finally-found-you-story-02.webp",
          "relativePath": "posts/skincare-beauty/finally-found-you-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/finally-found-you-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-007",
    "title": "Skintific — Skincare & Beauty Visual Reference",
    "brandId": "brand-skintific",
    "brand": {
      "id": "brand-skintific",
      "name": "Skintific",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "S",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/skintific-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "skintific",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Skintific",
      "handle": "@skintific",
      "avatar": "/poc-bencma/logos/skincare-beauty/skintific-logo.webp",
      "link": "https://bencma.com/brand/skintific/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/skintific-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/skintific-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/skintific-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/skintific-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/skintific-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/skintific/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "skintific",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/skintific-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/skintific-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/skintific-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "skintific-post-01.webp",
          "relativePath": "posts/skincare-beauty/skintific-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/skintific-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "skintific-post-02.webp",
          "relativePath": "posts/skincare-beauty/skintific-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/skintific-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "skintific-story-01.webp",
          "relativePath": "posts/skincare-beauty/skintific-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/skintific-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "skintific-story-02.webp",
          "relativePath": "posts/skincare-beauty/skintific-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/skintific-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-008",
    "title": "Wardah — Skincare & Beauty Visual Reference",
    "brandId": "brand-wardah",
    "brand": {
      "id": "brand-wardah",
      "name": "Wardah",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "W",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/wardah-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "wardah",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Wardah",
      "handle": "@wardah",
      "avatar": "/poc-bencma/logos/skincare-beauty/wardah-logo.webp",
      "link": "https://bencma.com/brand/wardah/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/wardah-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/wardah-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/wardah-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/wardah-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/wardah-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/wardah/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "wardah",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/wardah-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/wardah-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/wardah-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "wardah-post-01.webp",
          "relativePath": "posts/skincare-beauty/wardah-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/wardah-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "wardah-post-02.webp",
          "relativePath": "posts/skincare-beauty/wardah-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/wardah-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "wardah-story-01.webp",
          "relativePath": "posts/skincare-beauty/wardah-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/wardah-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "wardah-story-02.webp",
          "relativePath": "posts/skincare-beauty/wardah-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/wardah-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-009",
    "title": "Luxcrime — Skincare & Beauty Visual Reference",
    "brandId": "brand-luxcrime",
    "brand": {
      "id": "brand-luxcrime",
      "name": "Luxcrime",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "L",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/luxcrime-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "luxcrime",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Luxcrime",
      "handle": "@luxcrime",
      "avatar": "/poc-bencma/logos/skincare-beauty/luxcrime-logo.webp",
      "link": "https://bencma.com/brand/luxcrime/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/luxcrime-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/luxcrime-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/luxcrime-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/luxcrime-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/luxcrime-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/luxcrime/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "luxcrime",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/luxcrime-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/luxcrime-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/luxcrime-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "luxcrime-post-01.webp",
          "relativePath": "posts/skincare-beauty/luxcrime-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/luxcrime-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "luxcrime-post-02.webp",
          "relativePath": "posts/skincare-beauty/luxcrime-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/luxcrime-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "luxcrime-story-01.webp",
          "relativePath": "posts/skincare-beauty/luxcrime-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/luxcrime-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "luxcrime-story-02.webp",
          "relativePath": "posts/skincare-beauty/luxcrime-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/luxcrime-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-010",
    "title": "SOMETHINC — Skincare & Beauty Visual Reference",
    "brandId": "brand-somethinc",
    "brand": {
      "id": "brand-somethinc",
      "name": "SOMETHINC",
      "description": "Curated Skincare & Beauty brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Skincare & Beauty",
      "logoText": "S",
      "logoBg": "#FAF8F5",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/skincare-beauty/somethinc-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "somethinc",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "SOMETHINC",
      "handle": "@somethinc",
      "avatar": "/poc-bencma/logos/skincare-beauty/somethinc-logo.webp",
      "link": "https://bencma.com/brand/somethinc/posts"
    },
    "coverImage": "/poc-bencma/posts/skincare-beauty/somethinc-post-01.webp",
    "images": [
      "/poc-bencma/posts/skincare-beauty/somethinc-post-01.webp",
      "/poc-bencma/posts/skincare-beauty/somethinc-post-02.webp",
      "/poc-bencma/posts/skincare-beauty/somethinc-story-01.webp",
      "/poc-bencma/posts/skincare-beauty/somethinc-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/somethinc/posts",
    "industry": "Skincare & Beauty",
    "category": "Skincare & Beauty",
    "style": [
      "Clean",
      "Product Focus",
      "Editorial"
    ],
    "colors": [
      "#FAF8F5",
      "#E8D5E8",
      "#1F2937"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "somethinc",
      "categorySlug": "skincare-beauty",
      "logoFile": "/poc-bencma/logos/skincare-beauty/somethinc-logo.webp",
      "logoRelativePath": "logos/skincare-beauty/somethinc-logo.webp",
      "postFile": "/poc-bencma/posts/skincare-beauty/somethinc-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "somethinc-post-01.webp",
          "relativePath": "posts/skincare-beauty/somethinc-post-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/somethinc-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "somethinc-post-02.webp",
          "relativePath": "posts/skincare-beauty/somethinc-post-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/somethinc-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "somethinc-story-01.webp",
          "relativePath": "posts/skincare-beauty/somethinc-story-01.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/somethinc-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "somethinc-story-02.webp",
          "relativePath": "posts/skincare-beauty/somethinc-story-02.webp",
          "publicUrl": "/poc-bencma/posts/skincare-beauty/somethinc-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-011",
    "title": "ACB Bank — Finance Visual Reference",
    "brandId": "brand-acb-bank",
    "brand": {
      "id": "brand-acb-bank",
      "name": "ACB Bank",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "AB",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/acb-bank-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "acb.bank",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "ACB Bank",
      "handle": "@acb.bank",
      "avatar": "/poc-bencma/logos/finance/acb-bank-logo.webp",
      "link": "https://bencma.com/brand/acb-bank/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/acb-bank-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/acb-bank-post-01.webp",
      "/poc-bencma/posts/finance/acb-bank-post-02.webp",
      "/poc-bencma/posts/finance/acb-bank-story-01.webp",
      "/poc-bencma/posts/finance/acb-bank-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/acb-bank/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "acb-bank",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/acb-bank-logo.webp",
      "logoRelativePath": "logos/finance/acb-bank-logo.webp",
      "postFile": "/poc-bencma/posts/finance/acb-bank-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "acb-bank-post-01.webp",
          "relativePath": "posts/finance/acb-bank-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/acb-bank-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "acb-bank-post-02.webp",
          "relativePath": "posts/finance/acb-bank-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/acb-bank-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "acb-bank-story-01.webp",
          "relativePath": "posts/finance/acb-bank-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/acb-bank-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "acb-bank-story-02.webp",
          "relativePath": "posts/finance/acb-bank-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/acb-bank-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-012",
    "title": "FLOQ — Finance Visual Reference",
    "brandId": "brand-floq",
    "brand": {
      "id": "brand-floq",
      "name": "FLOQ",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "F",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/floq-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "floq",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "FLOQ",
      "handle": "@floq",
      "avatar": "/poc-bencma/logos/finance/floq-logo.webp",
      "link": "https://bencma.com/brand/floq/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/floq-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/floq-post-01.webp",
      "/poc-bencma/posts/finance/floq-post-02.webp",
      "/poc-bencma/posts/finance/floq-story-01.webp",
      "/poc-bencma/posts/finance/floq-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/floq/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "floq",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/floq-logo.webp",
      "logoRelativePath": "logos/finance/floq-logo.webp",
      "postFile": "/poc-bencma/posts/finance/floq-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "floq-post-01.webp",
          "relativePath": "posts/finance/floq-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/floq-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "floq-post-02.webp",
          "relativePath": "posts/finance/floq-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/floq-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "floq-story-01.webp",
          "relativePath": "posts/finance/floq-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/floq-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "floq-story-02.webp",
          "relativePath": "posts/finance/floq-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/floq-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-013",
    "title": "Nubank — Finance Visual Reference",
    "brandId": "brand-nubank",
    "brand": {
      "id": "brand-nubank",
      "name": "Nubank",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "N",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/nubank-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "nubank",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Nubank",
      "handle": "@nubank",
      "avatar": "/poc-bencma/logos/finance/nubank-logo.webp",
      "link": "https://bencma.com/brand/nubank/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/nubank-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/nubank-post-01.webp",
      "/poc-bencma/posts/finance/nubank-post-02.webp",
      "/poc-bencma/posts/finance/nubank-story-01.webp",
      "/poc-bencma/posts/finance/nubank-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/nubank/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "nubank",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/nubank-logo.webp",
      "logoRelativePath": "logos/finance/nubank-logo.webp",
      "postFile": "/poc-bencma/posts/finance/nubank-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "nubank-post-01.webp",
          "relativePath": "posts/finance/nubank-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/nubank-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "nubank-post-02.webp",
          "relativePath": "posts/finance/nubank-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/nubank-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "nubank-story-01.webp",
          "relativePath": "posts/finance/nubank-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/nubank-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "nubank-story-02.webp",
          "relativePath": "posts/finance/nubank-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/nubank-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-014",
    "title": "Revolut — Finance Visual Reference",
    "brandId": "brand-revolut",
    "brand": {
      "id": "brand-revolut",
      "name": "Revolut",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "R",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/revolut-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "revolut",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Revolut",
      "handle": "@revolut",
      "avatar": "/poc-bencma/logos/finance/revolut-logo.webp",
      "link": "https://bencma.com/brand/revolut/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/revolut-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/revolut-post-01.webp",
      "/poc-bencma/posts/finance/revolut-post-02.webp",
      "/poc-bencma/posts/finance/revolut-story-01.webp",
      "/poc-bencma/posts/finance/revolut-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/revolut/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "revolut",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/revolut-logo.webp",
      "logoRelativePath": "logos/finance/revolut-logo.webp",
      "postFile": "/poc-bencma/posts/finance/revolut-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "revolut-post-01.webp",
          "relativePath": "posts/finance/revolut-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/revolut-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "revolut-post-02.webp",
          "relativePath": "posts/finance/revolut-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/revolut-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "revolut-story-01.webp",
          "relativePath": "posts/finance/revolut-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/revolut-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "revolut-story-02.webp",
          "relativePath": "posts/finance/revolut-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/revolut-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-015",
    "title": "Seabank Indonesia — Finance Visual Reference",
    "brandId": "brand-seabank-indonesia",
    "brand": {
      "id": "brand-seabank-indonesia",
      "name": "Seabank Indonesia",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "SI",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/seabank-indonesia-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "seabank.indonesia",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Seabank Indonesia",
      "handle": "@seabank.indonesia",
      "avatar": "/poc-bencma/logos/finance/seabank-indonesia-logo.webp",
      "link": "https://bencma.com/brand/seabank-indonesia/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/seabank-indonesia-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/seabank-indonesia-post-01.webp",
      "/poc-bencma/posts/finance/seabank-indonesia-post-02.webp",
      "/poc-bencma/posts/finance/seabank-indonesia-story-01.webp",
      "/poc-bencma/posts/finance/seabank-indonesia-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/seabank-indonesia/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "seabank-indonesia",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/seabank-indonesia-logo.webp",
      "logoRelativePath": "logos/finance/seabank-indonesia-logo.webp",
      "postFile": "/poc-bencma/posts/finance/seabank-indonesia-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "seabank-indonesia-post-01.webp",
          "relativePath": "posts/finance/seabank-indonesia-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/seabank-indonesia-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "seabank-indonesia-post-02.webp",
          "relativePath": "posts/finance/seabank-indonesia-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/seabank-indonesia-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "seabank-indonesia-story-01.webp",
          "relativePath": "posts/finance/seabank-indonesia-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/seabank-indonesia-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "seabank-indonesia-story-02.webp",
          "relativePath": "posts/finance/seabank-indonesia-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/seabank-indonesia-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-016",
    "title": "Bareksa — Finance Visual Reference",
    "brandId": "brand-bareksa",
    "brand": {
      "id": "brand-bareksa",
      "name": "Bareksa",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "B",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/bareksa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "bareksa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Bareksa",
      "handle": "@bareksa",
      "avatar": "/poc-bencma/logos/finance/bareksa-logo.webp",
      "link": "https://bencma.com/brand/bareksa/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/bareksa-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/bareksa-post-01.webp",
      "/poc-bencma/posts/finance/bareksa-post-02.webp",
      "/poc-bencma/posts/finance/bareksa-story-01.webp",
      "/poc-bencma/posts/finance/bareksa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/bareksa/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "bareksa",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/bareksa-logo.webp",
      "logoRelativePath": "logos/finance/bareksa-logo.webp",
      "postFile": "/poc-bencma/posts/finance/bareksa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "bareksa-post-01.webp",
          "relativePath": "posts/finance/bareksa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bareksa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "bareksa-post-02.webp",
          "relativePath": "posts/finance/bareksa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bareksa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "bareksa-story-01.webp",
          "relativePath": "posts/finance/bareksa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bareksa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "bareksa-story-02.webp",
          "relativePath": "posts/finance/bareksa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bareksa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-017",
    "title": "Blu by BCA Digital — Finance Visual Reference",
    "brandId": "brand-blu",
    "brand": {
      "id": "brand-blu",
      "name": "Blu by BCA Digital",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "BB",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/blu-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "blu",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Blu by BCA Digital",
      "handle": "@blu",
      "avatar": "/poc-bencma/logos/finance/blu-logo.webp",
      "link": "https://bencma.com/brand/blu/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/blu-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/blu-post-01.webp",
      "/poc-bencma/posts/finance/blu-post-02.webp",
      "/poc-bencma/posts/finance/blu-story-01.webp",
      "/poc-bencma/posts/finance/blu-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/blu/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "blu",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/blu-logo.webp",
      "logoRelativePath": "logos/finance/blu-logo.webp",
      "postFile": "/poc-bencma/posts/finance/blu-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "blu-post-01.webp",
          "relativePath": "posts/finance/blu-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/blu-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "blu-post-02.webp",
          "relativePath": "posts/finance/blu-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/blu-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "blu-story-01.webp",
          "relativePath": "posts/finance/blu-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/blu-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "blu-story-02.webp",
          "relativePath": "posts/finance/blu-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/blu-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-018",
    "title": "Ajaib — Finance Visual Reference",
    "brandId": "brand-ajaib",
    "brand": {
      "id": "brand-ajaib",
      "name": "Ajaib",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "A",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/ajaib-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ajaib",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Ajaib",
      "handle": "@ajaib",
      "avatar": "/poc-bencma/logos/finance/ajaib-logo.webp",
      "link": "https://bencma.com/brand/ajaib/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/ajaib-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/ajaib-post-01.webp",
      "/poc-bencma/posts/finance/ajaib-post-02.webp",
      "/poc-bencma/posts/finance/ajaib-story-01.webp",
      "/poc-bencma/posts/finance/ajaib-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ajaib/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ajaib",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/ajaib-logo.webp",
      "logoRelativePath": "logos/finance/ajaib-logo.webp",
      "postFile": "/poc-bencma/posts/finance/ajaib-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ajaib-post-01.webp",
          "relativePath": "posts/finance/ajaib-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/ajaib-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ajaib-post-02.webp",
          "relativePath": "posts/finance/ajaib-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/ajaib-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "ajaib-story-01.webp",
          "relativePath": "posts/finance/ajaib-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/ajaib-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "ajaib-story-02.webp",
          "relativePath": "posts/finance/ajaib-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/ajaib-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-019",
    "title": "Bibit — Finance Visual Reference",
    "brandId": "brand-bibit",
    "brand": {
      "id": "brand-bibit",
      "name": "Bibit",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "B",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/bibit-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "bibit",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Bibit",
      "handle": "@bibit",
      "avatar": "/poc-bencma/logos/finance/bibit-logo.webp",
      "link": "https://bencma.com/brand/bibit/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/bibit-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/bibit-post-01.webp",
      "/poc-bencma/posts/finance/bibit-post-02.webp",
      "/poc-bencma/posts/finance/bibit-story-01.webp",
      "/poc-bencma/posts/finance/bibit-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/bibit/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "bibit",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/bibit-logo.webp",
      "logoRelativePath": "logos/finance/bibit-logo.webp",
      "postFile": "/poc-bencma/posts/finance/bibit-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "bibit-post-01.webp",
          "relativePath": "posts/finance/bibit-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bibit-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "bibit-post-02.webp",
          "relativePath": "posts/finance/bibit-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bibit-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "bibit-story-01.webp",
          "relativePath": "posts/finance/bibit-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bibit-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "bibit-story-02.webp",
          "relativePath": "posts/finance/bibit-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bibit-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-020",
    "title": "Bank Jago — Finance Visual Reference",
    "brandId": "brand-bank-jago",
    "brand": {
      "id": "brand-bank-jago",
      "name": "Bank Jago",
      "description": "Curated Finance brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Finance",
      "logoText": "BJ",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/finance/bank-jago-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "bank.jago",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Bank Jago",
      "handle": "@bank.jago",
      "avatar": "/poc-bencma/logos/finance/bank-jago-logo.webp",
      "link": "https://bencma.com/brand/bank-jago/posts"
    },
    "coverImage": "/poc-bencma/posts/finance/bank-jago-post-01.webp",
    "images": [
      "/poc-bencma/posts/finance/bank-jago-post-01.webp",
      "/poc-bencma/posts/finance/bank-jago-post-02.webp",
      "/poc-bencma/posts/finance/bank-jago-story-01.webp",
      "/poc-bencma/posts/finance/bank-jago-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/bank-jago/posts",
    "industry": "Finance",
    "category": "Finance",
    "style": [
      "Corporate",
      "Modern",
      "Clean"
    ],
    "colors": [
      "#0F172A",
      "#2563EB",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "bank-jago",
      "categorySlug": "finance",
      "logoFile": "/poc-bencma/logos/finance/bank-jago-logo.webp",
      "logoRelativePath": "logos/finance/bank-jago-logo.webp",
      "postFile": "/poc-bencma/posts/finance/bank-jago-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "bank-jago-post-01.webp",
          "relativePath": "posts/finance/bank-jago-post-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bank-jago-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "bank-jago-post-02.webp",
          "relativePath": "posts/finance/bank-jago-post-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bank-jago-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "bank-jago-story-01.webp",
          "relativePath": "posts/finance/bank-jago-story-01.webp",
          "publicUrl": "/poc-bencma/posts/finance/bank-jago-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "bank-jago-story-02.webp",
          "relativePath": "posts/finance/bank-jago-story-02.webp",
          "publicUrl": "/poc-bencma/posts/finance/bank-jago-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-021",
    "title": "Pizza Hut Vietnam — F&B Visual Reference",
    "brandId": "brand-pizza-hut-vietnam",
    "brand": {
      "id": "brand-pizza-hut-vietnam",
      "name": "Pizza Hut Vietnam",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "PH",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/pizza-hut-vietnam-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "pizza.hut.vietnam",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Pizza Hut Vietnam",
      "handle": "@pizza.hut.vietnam",
      "avatar": "/poc-bencma/logos/fnb/pizza-hut-vietnam-logo.webp",
      "link": "https://bencma.com/brand/pizza-hut-vietnam/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-01.webp",
      "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-02.webp",
      "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-03.webp",
      "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/pizza-hut-vietnam/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": true,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "pizza-hut-vietnam",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/pizza-hut-vietnam-logo.webp",
      "logoRelativePath": "logos/fnb/pizza-hut-vietnam-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "pizza-hut-vietnam-post-01.webp",
          "relativePath": "posts/fnb/pizza-hut-vietnam-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "pizza-hut-vietnam-post-02.webp",
          "relativePath": "posts/fnb/pizza-hut-vietnam-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "pizza-hut-vietnam-post-03.webp",
          "relativePath": "posts/fnb/pizza-hut-vietnam-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "pizza-hut-vietnam-post-04.webp",
          "relativePath": "posts/fnb/pizza-hut-vietnam-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/pizza-hut-vietnam-post-04.webp"
        }
      ],
      "bencmaProOnly": false
    }
  },
  {
    "id": "poc-022",
    "title": "Selamat Wafer — F&B Visual Reference",
    "brandId": "brand-selamat-wafer",
    "brand": {
      "id": "brand-selamat-wafer",
      "name": "Selamat Wafer",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "SW",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/selamat-wafer-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "selamat.wafer",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Selamat Wafer",
      "handle": "@selamat.wafer",
      "avatar": "/poc-bencma/logos/fnb/selamat-wafer-logo.webp",
      "link": "https://bencma.com/brand/selamat-wafer/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/selamat-wafer-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/selamat-wafer-post-01.webp",
      "/poc-bencma/posts/fnb/selamat-wafer-post-02.webp",
      "/poc-bencma/posts/fnb/selamat-wafer-story-01.webp",
      "/poc-bencma/posts/fnb/selamat-wafer-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/selamat-wafer/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "selamat-wafer",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/selamat-wafer-logo.webp",
      "logoRelativePath": "logos/fnb/selamat-wafer-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/selamat-wafer-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "selamat-wafer-post-01.webp",
          "relativePath": "posts/fnb/selamat-wafer-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/selamat-wafer-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "selamat-wafer-post-02.webp",
          "relativePath": "posts/fnb/selamat-wafer-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/selamat-wafer-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "selamat-wafer-story-01.webp",
          "relativePath": "posts/fnb/selamat-wafer-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/selamat-wafer-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "selamat-wafer-story-02.webp",
          "relativePath": "posts/fnb/selamat-wafer-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/selamat-wafer-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-023",
    "title": "Krispy Kreme Qatar — F&B Visual Reference",
    "brandId": "brand-krispy-kreme-qatar",
    "brand": {
      "id": "brand-krispy-kreme-qatar",
      "name": "Krispy Kreme Qatar",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "KK",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/krispy-kreme-qatar-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "krispy.kreme.qatar",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Krispy Kreme Qatar",
      "handle": "@krispy.kreme.qatar",
      "avatar": "/poc-bencma/logos/fnb/krispy-kreme-qatar-logo.webp",
      "link": "https://bencma.com/brand/krispy-kreme-qatar/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-01.webp",
      "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-02.webp",
      "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-03.webp",
      "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/krispy-kreme-qatar/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "krispy-kreme-qatar",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/krispy-kreme-qatar-logo.webp",
      "logoRelativePath": "logos/fnb/krispy-kreme-qatar-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "krispy-kreme-qatar-post-01.webp",
          "relativePath": "posts/fnb/krispy-kreme-qatar-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "krispy-kreme-qatar-post-02.webp",
          "relativePath": "posts/fnb/krispy-kreme-qatar-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "krispy-kreme-qatar-post-03.webp",
          "relativePath": "posts/fnb/krispy-kreme-qatar-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "krispy-kreme-qatar-post-04.webp",
          "relativePath": "posts/fnb/krispy-kreme-qatar-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/krispy-kreme-qatar-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-024",
    "title": "SUSHI YAY! — F&B Visual Reference",
    "brandId": "brand-sushi-yay",
    "brand": {
      "id": "brand-sushi-yay",
      "name": "SUSHI YAY!",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "SY",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/sushi-yay-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "sushi.yay",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "SUSHI YAY!",
      "handle": "@sushi.yay",
      "avatar": "/poc-bencma/logos/fnb/sushi-yay-logo.webp",
      "link": "https://bencma.com/brand/sushi-yay/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/sushi-yay-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/sushi-yay-post-01.webp",
      "/poc-bencma/posts/fnb/sushi-yay-post-02.webp",
      "/poc-bencma/posts/fnb/sushi-yay-post-03.webp",
      "/poc-bencma/posts/fnb/sushi-yay-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/sushi-yay/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "sushi-yay",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/sushi-yay-logo.webp",
      "logoRelativePath": "logos/fnb/sushi-yay-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/sushi-yay-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "sushi-yay-post-01.webp",
          "relativePath": "posts/fnb/sushi-yay-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/sushi-yay-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "sushi-yay-post-02.webp",
          "relativePath": "posts/fnb/sushi-yay-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/sushi-yay-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "sushi-yay-post-03.webp",
          "relativePath": "posts/fnb/sushi-yay-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/sushi-yay-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "sushi-yay-post-04.webp",
          "relativePath": "posts/fnb/sushi-yay-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/sushi-yay-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-025",
    "title": "Brekki — F&B Visual Reference",
    "brandId": "brand-brekki",
    "brand": {
      "id": "brand-brekki",
      "name": "Brekki",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "B",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/brekki-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "brekki",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Brekki",
      "handle": "@brekki",
      "avatar": "/poc-bencma/logos/fnb/brekki-logo.webp",
      "link": "https://bencma.com/brand/brekki/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/brekki-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/brekki-post-01.webp",
      "/poc-bencma/posts/fnb/brekki-post-02.webp",
      "/poc-bencma/posts/fnb/brekki-post-03.webp",
      "/poc-bencma/posts/fnb/brekki-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/brekki/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "brekki",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/brekki-logo.webp",
      "logoRelativePath": "logos/fnb/brekki-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/brekki-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "brekki-post-01.webp",
          "relativePath": "posts/fnb/brekki-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/brekki-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "brekki-post-02.webp",
          "relativePath": "posts/fnb/brekki-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/brekki-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "brekki-post-03.webp",
          "relativePath": "posts/fnb/brekki-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/brekki-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "brekki-post-04.webp",
          "relativePath": "posts/fnb/brekki-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/brekki-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-026",
    "title": "Popeyes Mexico — F&B Visual Reference",
    "brandId": "brand-popeyes-mexico",
    "brand": {
      "id": "brand-popeyes-mexico",
      "name": "Popeyes Mexico",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "PM",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/popeyes-mexico-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "popeyes.mexico",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Popeyes Mexico",
      "handle": "@popeyes.mexico",
      "avatar": "/poc-bencma/logos/fnb/popeyes-mexico-logo.webp",
      "link": "https://bencma.com/brand/popeyes-mexico/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/popeyes-mexico-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/popeyes-mexico-post-01.webp",
      "/poc-bencma/posts/fnb/popeyes-mexico-post-02.webp",
      "/poc-bencma/posts/fnb/popeyes-mexico-post-03.webp",
      "/poc-bencma/posts/fnb/popeyes-mexico-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/popeyes-mexico/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "popeyes-mexico",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/popeyes-mexico-logo.webp",
      "logoRelativePath": "logos/fnb/popeyes-mexico-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/popeyes-mexico-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "popeyes-mexico-post-01.webp",
          "relativePath": "posts/fnb/popeyes-mexico-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/popeyes-mexico-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "popeyes-mexico-post-02.webp",
          "relativePath": "posts/fnb/popeyes-mexico-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/popeyes-mexico-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "popeyes-mexico-post-03.webp",
          "relativePath": "posts/fnb/popeyes-mexico-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/popeyes-mexico-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "popeyes-mexico-post-04.webp",
          "relativePath": "posts/fnb/popeyes-mexico-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/popeyes-mexico-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-027",
    "title": "Asian Corner — F&B Visual Reference",
    "brandId": "brand-asian-corner",
    "brand": {
      "id": "brand-asian-corner",
      "name": "Asian Corner",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "AC",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/asian-corner-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "asian.corner",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Asian Corner",
      "handle": "@asian.corner",
      "avatar": "/poc-bencma/logos/fnb/asian-corner-logo.webp",
      "link": "https://bencma.com/brand/asian-corner/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/asian-corner-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/asian-corner-post-01.webp",
      "/poc-bencma/posts/fnb/asian-corner-post-02.webp",
      "/poc-bencma/posts/fnb/asian-corner-post-03.webp",
      "/poc-bencma/posts/fnb/asian-corner-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/asian-corner/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "asian-corner",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/asian-corner-logo.webp",
      "logoRelativePath": "logos/fnb/asian-corner-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/asian-corner-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "asian-corner-post-01.webp",
          "relativePath": "posts/fnb/asian-corner-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/asian-corner-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "asian-corner-post-02.webp",
          "relativePath": "posts/fnb/asian-corner-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/asian-corner-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "asian-corner-post-03.webp",
          "relativePath": "posts/fnb/asian-corner-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/asian-corner-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "asian-corner-post-04.webp",
          "relativePath": "posts/fnb/asian-corner-post-04.webp",
          "publicUrl": "/poc-bencma/posts/fnb/asian-corner-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-028",
    "title": "Twinky Patisserie — F&B Visual Reference",
    "brandId": "brand-twinky-patisserie",
    "brand": {
      "id": "brand-twinky-patisserie",
      "name": "Twinky Patisserie",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "TP",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/twinky-patisserie-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "twinky.patisserie",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Twinky Patisserie",
      "handle": "@twinky.patisserie",
      "avatar": "/poc-bencma/logos/fnb/twinky-patisserie-logo.webp",
      "link": "https://bencma.com/brand/twinky-patisserie/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/twinky-patisserie-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/twinky-patisserie-post-01.webp",
      "/poc-bencma/posts/fnb/twinky-patisserie-post-02.webp",
      "/poc-bencma/posts/fnb/twinky-patisserie-story-01.webp",
      "/poc-bencma/posts/fnb/twinky-patisserie-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/twinky-patisserie/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "twinky-patisserie",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/twinky-patisserie-logo.webp",
      "logoRelativePath": "logos/fnb/twinky-patisserie-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/twinky-patisserie-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "twinky-patisserie-post-01.webp",
          "relativePath": "posts/fnb/twinky-patisserie-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twinky-patisserie-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "twinky-patisserie-post-02.webp",
          "relativePath": "posts/fnb/twinky-patisserie-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twinky-patisserie-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "twinky-patisserie-story-01.webp",
          "relativePath": "posts/fnb/twinky-patisserie-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twinky-patisserie-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "twinky-patisserie-story-02.webp",
          "relativePath": "posts/fnb/twinky-patisserie-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twinky-patisserie-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-029",
    "title": "Twister Wafer Roll — F&B Visual Reference",
    "brandId": "brand-twister-wafer-roll",
    "brand": {
      "id": "brand-twister-wafer-roll",
      "name": "Twister Wafer Roll",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "TW",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/twister-wafer-roll-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "twister.wafer.roll",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Twister Wafer Roll",
      "handle": "@twister.wafer.roll",
      "avatar": "/poc-bencma/logos/fnb/twister-wafer-roll-logo.webp",
      "link": "https://bencma.com/brand/twister-wafer-roll/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/twister-wafer-roll-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/twister-wafer-roll-post-01.webp",
      "/poc-bencma/posts/fnb/twister-wafer-roll-post-02.webp",
      "/poc-bencma/posts/fnb/twister-wafer-roll-story-01.webp",
      "/poc-bencma/posts/fnb/twister-wafer-roll-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/twister-wafer-roll/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "twister-wafer-roll",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/twister-wafer-roll-logo.webp",
      "logoRelativePath": "logos/fnb/twister-wafer-roll-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/twister-wafer-roll-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "twister-wafer-roll-post-01.webp",
          "relativePath": "posts/fnb/twister-wafer-roll-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twister-wafer-roll-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "twister-wafer-roll-post-02.webp",
          "relativePath": "posts/fnb/twister-wafer-roll-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twister-wafer-roll-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "twister-wafer-roll-story-01.webp",
          "relativePath": "posts/fnb/twister-wafer-roll-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twister-wafer-roll-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "twister-wafer-roll-story-02.webp",
          "relativePath": "posts/fnb/twister-wafer-roll-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/twister-wafer-roll-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-030",
    "title": "Kudo Kudo Iraq — F&B Visual Reference",
    "brandId": "brand-kudo-kudo-iraq",
    "brand": {
      "id": "brand-kudo-kudo-iraq",
      "name": "Kudo Kudo Iraq",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "KK",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/kudo-kudo-iraq-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "kudo.kudo.iraq",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Kudo Kudo Iraq",
      "handle": "@kudo.kudo.iraq",
      "avatar": "/poc-bencma/logos/fnb/kudo-kudo-iraq-logo.webp",
      "link": "https://bencma.com/brand/kudo-kudo-iraq/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-01.webp",
      "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-02.webp",
      "/poc-bencma/posts/fnb/kudo-kudo-iraq-story-01.webp",
      "/poc-bencma/posts/fnb/kudo-kudo-iraq-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/kudo-kudo-iraq/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "kudo-kudo-iraq",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/kudo-kudo-iraq-logo.webp",
      "logoRelativePath": "logos/fnb/kudo-kudo-iraq-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "kudo-kudo-iraq-post-01.webp",
          "relativePath": "posts/fnb/kudo-kudo-iraq-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "kudo-kudo-iraq-post-02.webp",
          "relativePath": "posts/fnb/kudo-kudo-iraq-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kudo-kudo-iraq-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "kudo-kudo-iraq-story-01.webp",
          "relativePath": "posts/fnb/kudo-kudo-iraq-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kudo-kudo-iraq-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "kudo-kudo-iraq-story-02.webp",
          "relativePath": "posts/fnb/kudo-kudo-iraq-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kudo-kudo-iraq-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-031",
    "title": "Gong Cha — F&B Visual Reference",
    "brandId": "brand-gong-cha",
    "brand": {
      "id": "brand-gong-cha",
      "name": "Gong Cha",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "GC",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/gong-cha-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "gong.cha",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Gong Cha",
      "handle": "@gong.cha",
      "avatar": "/poc-bencma/logos/fnb/gong-cha-logo.webp",
      "link": "https://bencma.com/brand/gong-cha/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/gong-cha-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/gong-cha-post-01.webp",
      "/poc-bencma/posts/fnb/gong-cha-post-02.webp",
      "/poc-bencma/posts/fnb/gong-cha-story-01.webp",
      "/poc-bencma/posts/fnb/gong-cha-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/gong-cha/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "gong-cha",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/gong-cha-logo.webp",
      "logoRelativePath": "logos/fnb/gong-cha-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/gong-cha-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "gong-cha-post-01.webp",
          "relativePath": "posts/fnb/gong-cha-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/gong-cha-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "gong-cha-post-02.webp",
          "relativePath": "posts/fnb/gong-cha-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/gong-cha-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "gong-cha-story-01.webp",
          "relativePath": "posts/fnb/gong-cha-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/gong-cha-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "gong-cha-story-02.webp",
          "relativePath": "posts/fnb/gong-cha-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/gong-cha-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-032",
    "title": "Crumbl Cookies — F&B Visual Reference",
    "brandId": "brand-crumbl-cookies",
    "brand": {
      "id": "brand-crumbl-cookies",
      "name": "Crumbl Cookies",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "CC",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/crumbl-cookies-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "crumbl.cookies",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Crumbl Cookies",
      "handle": "@crumbl.cookies",
      "avatar": "/poc-bencma/logos/fnb/crumbl-cookies-logo.webp",
      "link": "https://bencma.com/brand/crumbl-cookies/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/crumbl-cookies-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/crumbl-cookies-post-01.webp",
      "/poc-bencma/posts/fnb/crumbl-cookies-post-02.webp",
      "/poc-bencma/posts/fnb/crumbl-cookies-story-01.webp",
      "/poc-bencma/posts/fnb/crumbl-cookies-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/crumbl-cookies/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "crumbl-cookies",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/crumbl-cookies-logo.webp",
      "logoRelativePath": "logos/fnb/crumbl-cookies-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/crumbl-cookies-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "crumbl-cookies-post-01.webp",
          "relativePath": "posts/fnb/crumbl-cookies-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/crumbl-cookies-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "crumbl-cookies-post-02.webp",
          "relativePath": "posts/fnb/crumbl-cookies-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/crumbl-cookies-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "crumbl-cookies-story-01.webp",
          "relativePath": "posts/fnb/crumbl-cookies-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/crumbl-cookies-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "crumbl-cookies-story-02.webp",
          "relativePath": "posts/fnb/crumbl-cookies-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/crumbl-cookies-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-033",
    "title": "Wizzmie — F&B Visual Reference",
    "brandId": "brand-wizzmie",
    "brand": {
      "id": "brand-wizzmie",
      "name": "Wizzmie",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "W",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/wizzmie-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "wizzmie",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Wizzmie",
      "handle": "@wizzmie",
      "avatar": "/poc-bencma/logos/fnb/wizzmie-logo.webp",
      "link": "https://bencma.com/brand/wizzmie/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/wizzmie-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/wizzmie-post-01.webp",
      "/poc-bencma/posts/fnb/wizzmie-post-02.webp",
      "/poc-bencma/posts/fnb/wizzmie-story-01.webp",
      "/poc-bencma/posts/fnb/wizzmie-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/wizzmie/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "wizzmie",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/wizzmie-logo.webp",
      "logoRelativePath": "logos/fnb/wizzmie-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/wizzmie-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "wizzmie-post-01.webp",
          "relativePath": "posts/fnb/wizzmie-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/wizzmie-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "wizzmie-post-02.webp",
          "relativePath": "posts/fnb/wizzmie-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/wizzmie-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "wizzmie-story-01.webp",
          "relativePath": "posts/fnb/wizzmie-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/wizzmie-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "wizzmie-story-02.webp",
          "relativePath": "posts/fnb/wizzmie-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/wizzmie-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-034",
    "title": "Fore Coffee — F&B Visual Reference",
    "brandId": "brand-fore-coffee",
    "brand": {
      "id": "brand-fore-coffee",
      "name": "Fore Coffee",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "FC",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/fore-coffee-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "fore.coffee",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Fore Coffee",
      "handle": "@fore.coffee",
      "avatar": "/poc-bencma/logos/fnb/fore-coffee-logo.webp",
      "link": "https://bencma.com/brand/fore-coffee/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/fore-coffee-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/fore-coffee-post-01.webp",
      "/poc-bencma/posts/fnb/fore-coffee-post-02.webp",
      "/poc-bencma/posts/fnb/fore-coffee-post-03.webp",
      "/poc-bencma/posts/fnb/fore-coffee-story-01.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/fore-coffee/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "fore-coffee",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/fore-coffee-logo.webp",
      "logoRelativePath": "logos/fnb/fore-coffee-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/fore-coffee-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "fore-coffee-post-01.webp",
          "relativePath": "posts/fnb/fore-coffee-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/fore-coffee-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "fore-coffee-post-02.webp",
          "relativePath": "posts/fnb/fore-coffee-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/fore-coffee-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "fore-coffee-post-03.webp",
          "relativePath": "posts/fnb/fore-coffee-post-03.webp",
          "publicUrl": "/poc-bencma/posts/fnb/fore-coffee-post-03.webp"
        },
        {
          "kind": "story",
          "filename": "fore-coffee-story-01.webp",
          "relativePath": "posts/fnb/fore-coffee-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/fore-coffee-story-01.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-035",
    "title": "Dear Butter — F&B Visual Reference",
    "brandId": "brand-dear-butter",
    "brand": {
      "id": "brand-dear-butter",
      "name": "Dear Butter",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "DB",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/dear-butter-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "dear.butter",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Dear Butter",
      "handle": "@dear.butter",
      "avatar": "/poc-bencma/logos/fnb/dear-butter-logo.webp",
      "link": "https://bencma.com/brand/dear-butter/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/dear-butter-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/dear-butter-post-01.webp",
      "/poc-bencma/posts/fnb/dear-butter-post-02.webp",
      "/poc-bencma/posts/fnb/dear-butter-story-01.webp",
      "/poc-bencma/posts/fnb/dear-butter-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/dear-butter/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "dear-butter",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/dear-butter-logo.webp",
      "logoRelativePath": "logos/fnb/dear-butter-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/dear-butter-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "dear-butter-post-01.webp",
          "relativePath": "posts/fnb/dear-butter-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/dear-butter-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "dear-butter-post-02.webp",
          "relativePath": "posts/fnb/dear-butter-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/dear-butter-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "dear-butter-story-01.webp",
          "relativePath": "posts/fnb/dear-butter-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/dear-butter-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "dear-butter-story-02.webp",
          "relativePath": "posts/fnb/dear-butter-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/dear-butter-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-036",
    "title": "Janji Jiwa — F&B Visual Reference",
    "brandId": "brand-janji-jiwa",
    "brand": {
      "id": "brand-janji-jiwa",
      "name": "Janji Jiwa",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "JJ",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/janji-jiwa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "janji.jiwa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Janji Jiwa",
      "handle": "@janji.jiwa",
      "avatar": "/poc-bencma/logos/fnb/janji-jiwa-logo.webp",
      "link": "https://bencma.com/brand/janji-jiwa/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/janji-jiwa-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/janji-jiwa-post-01.webp",
      "/poc-bencma/posts/fnb/janji-jiwa-post-02.webp",
      "/poc-bencma/posts/fnb/janji-jiwa-story-01.webp",
      "/poc-bencma/posts/fnb/janji-jiwa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/janji-jiwa/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "janji-jiwa",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/janji-jiwa-logo.webp",
      "logoRelativePath": "logos/fnb/janji-jiwa-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/janji-jiwa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "janji-jiwa-post-01.webp",
          "relativePath": "posts/fnb/janji-jiwa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/janji-jiwa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "janji-jiwa-post-02.webp",
          "relativePath": "posts/fnb/janji-jiwa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/janji-jiwa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "janji-jiwa-story-01.webp",
          "relativePath": "posts/fnb/janji-jiwa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/janji-jiwa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "janji-jiwa-story-02.webp",
          "relativePath": "posts/fnb/janji-jiwa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/janji-jiwa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-037",
    "title": "Hangry — F&B Visual Reference",
    "brandId": "brand-hangry",
    "brand": {
      "id": "brand-hangry",
      "name": "Hangry",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "H",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/hangry-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "hangry",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Hangry",
      "handle": "@hangry",
      "avatar": "/poc-bencma/logos/fnb/hangry-logo.webp",
      "link": "https://bencma.com/brand/hangry/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/hangry-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/hangry-post-01.webp",
      "/poc-bencma/posts/fnb/hangry-post-02.webp",
      "/poc-bencma/posts/fnb/hangry-story-01.webp",
      "/poc-bencma/posts/fnb/hangry-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/hangry/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "hangry",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/hangry-logo.webp",
      "logoRelativePath": "logos/fnb/hangry-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/hangry-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "hangry-post-01.webp",
          "relativePath": "posts/fnb/hangry-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/hangry-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "hangry-post-02.webp",
          "relativePath": "posts/fnb/hangry-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/hangry-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "hangry-story-01.webp",
          "relativePath": "posts/fnb/hangry-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/hangry-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "hangry-story-02.webp",
          "relativePath": "posts/fnb/hangry-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/hangry-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-038",
    "title": "Kopi Kenangan — F&B Visual Reference",
    "brandId": "brand-kopi-kenangan",
    "brand": {
      "id": "brand-kopi-kenangan",
      "name": "Kopi Kenangan",
      "description": "Curated F&B brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "F&B",
      "logoText": "KK",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fnb/kopi-kenangan-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "kopi.kenangan",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Kopi Kenangan",
      "handle": "@kopi.kenangan",
      "avatar": "/poc-bencma/logos/fnb/kopi-kenangan-logo.webp",
      "link": "https://bencma.com/brand/kopi-kenangan/posts"
    },
    "coverImage": "/poc-bencma/posts/fnb/kopi-kenangan-post-01.webp",
    "images": [
      "/poc-bencma/posts/fnb/kopi-kenangan-post-01.webp",
      "/poc-bencma/posts/fnb/kopi-kenangan-post-02.webp",
      "/poc-bencma/posts/fnb/kopi-kenangan-story-01.webp",
      "/poc-bencma/posts/fnb/kopi-kenangan-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/kopi-kenangan/posts",
    "industry": "F&B",
    "category": "F&B",
    "style": [
      "Food Photography",
      "Vibrant",
      "Promotional"
    ],
    "colors": [
      "#EA580C",
      "#FFF7ED",
      "#1C1917"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "kopi-kenangan",
      "categorySlug": "fnb",
      "logoFile": "/poc-bencma/logos/fnb/kopi-kenangan-logo.webp",
      "logoRelativePath": "logos/fnb/kopi-kenangan-logo.webp",
      "postFile": "/poc-bencma/posts/fnb/kopi-kenangan-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "kopi-kenangan-post-01.webp",
          "relativePath": "posts/fnb/kopi-kenangan-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kopi-kenangan-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "kopi-kenangan-post-02.webp",
          "relativePath": "posts/fnb/kopi-kenangan-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kopi-kenangan-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "kopi-kenangan-story-01.webp",
          "relativePath": "posts/fnb/kopi-kenangan-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kopi-kenangan-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "kopi-kenangan-story-02.webp",
          "relativePath": "posts/fnb/kopi-kenangan-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fnb/kopi-kenangan-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-039",
    "title": "Sony Audio — Tech Visual Reference",
    "brandId": "brand-sony-audio",
    "brand": {
      "id": "brand-sony-audio",
      "name": "Sony Audio",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "SA",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/sony-audio-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "sony.audio",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Sony Audio",
      "handle": "@sony.audio",
      "avatar": "/poc-bencma/logos/tech/sony-audio-logo.webp",
      "link": "https://bencma.com/brand/sony-audio/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/sony-audio-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/sony-audio-post-01.webp",
      "/poc-bencma/posts/tech/sony-audio-post-02.webp",
      "/poc-bencma/posts/tech/sony-audio-post-03.webp",
      "/poc-bencma/posts/tech/sony-audio-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/sony-audio/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "sony-audio",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/sony-audio-logo.webp",
      "logoRelativePath": "logos/tech/sony-audio-logo.webp",
      "postFile": "/poc-bencma/posts/tech/sony-audio-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "sony-audio-post-01.webp",
          "relativePath": "posts/tech/sony-audio-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/sony-audio-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "sony-audio-post-02.webp",
          "relativePath": "posts/tech/sony-audio-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/sony-audio-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "sony-audio-post-03.webp",
          "relativePath": "posts/tech/sony-audio-post-03.webp",
          "publicUrl": "/poc-bencma/posts/tech/sony-audio-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "sony-audio-post-04.webp",
          "relativePath": "posts/tech/sony-audio-post-04.webp",
          "publicUrl": "/poc-bencma/posts/tech/sony-audio-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-040",
    "title": "Prolink — Tech Visual Reference",
    "brandId": "brand-prolink",
    "brand": {
      "id": "brand-prolink",
      "name": "Prolink",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "P",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/prolink-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "prolink",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Prolink",
      "handle": "@prolink",
      "avatar": "/poc-bencma/logos/tech/prolink-logo.webp",
      "link": "https://bencma.com/brand/prolink/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/prolink-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/prolink-post-01.webp",
      "/poc-bencma/posts/tech/prolink-post-02.webp",
      "/poc-bencma/posts/tech/prolink-story-01.webp",
      "/poc-bencma/posts/tech/prolink-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/prolink/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "prolink",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/prolink-logo.webp",
      "logoRelativePath": "logos/tech/prolink-logo.webp",
      "postFile": "/poc-bencma/posts/tech/prolink-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "prolink-post-01.webp",
          "relativePath": "posts/tech/prolink-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/prolink-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "prolink-post-02.webp",
          "relativePath": "posts/tech/prolink-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/prolink-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "prolink-story-01.webp",
          "relativePath": "posts/tech/prolink-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/prolink-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "prolink-story-02.webp",
          "relativePath": "posts/tech/prolink-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/prolink-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-041",
    "title": "Lovable — Tech Visual Reference",
    "brandId": "brand-lovable",
    "brand": {
      "id": "brand-lovable",
      "name": "Lovable",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "L",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/lovable-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "lovable",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Lovable",
      "handle": "@lovable",
      "avatar": "/poc-bencma/logos/tech/lovable-logo.webp",
      "link": "https://bencma.com/brand/lovable/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/lovable-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/lovable-post-01.webp",
      "/poc-bencma/posts/tech/lovable-post-02.webp",
      "/poc-bencma/posts/tech/lovable-story-01.webp",
      "/poc-bencma/posts/tech/lovable-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/lovable/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "lovable",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/lovable-logo.webp",
      "logoRelativePath": "logos/tech/lovable-logo.webp",
      "postFile": "/poc-bencma/posts/tech/lovable-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "lovable-post-01.webp",
          "relativePath": "posts/tech/lovable-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/lovable-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "lovable-post-02.webp",
          "relativePath": "posts/tech/lovable-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/lovable-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "lovable-story-01.webp",
          "relativePath": "posts/tech/lovable-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/lovable-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "lovable-story-02.webp",
          "relativePath": "posts/tech/lovable-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/lovable-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-042",
    "title": "Spotify — Tech Visual Reference",
    "brandId": "brand-spotify",
    "brand": {
      "id": "brand-spotify",
      "name": "Spotify",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "S",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/spotify-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "spotify",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Spotify",
      "handle": "@spotify",
      "avatar": "/poc-bencma/logos/tech/spotify-logo.webp",
      "link": "https://bencma.com/brand/spotify/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/spotify-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/spotify-post-01.webp",
      "/poc-bencma/posts/tech/spotify-post-02.webp",
      "/poc-bencma/posts/tech/spotify-story-01.webp",
      "/poc-bencma/posts/tech/spotify-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/spotify/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "spotify",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/spotify-logo.webp",
      "logoRelativePath": "logos/tech/spotify-logo.webp",
      "postFile": "/poc-bencma/posts/tech/spotify-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "spotify-post-01.webp",
          "relativePath": "posts/tech/spotify-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/spotify-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "spotify-post-02.webp",
          "relativePath": "posts/tech/spotify-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/spotify-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "spotify-story-01.webp",
          "relativePath": "posts/tech/spotify-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/spotify-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "spotify-story-02.webp",
          "relativePath": "posts/tech/spotify-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/spotify-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-043",
    "title": "Duolingo — Tech Visual Reference",
    "brandId": "brand-duolingo",
    "brand": {
      "id": "brand-duolingo",
      "name": "Duolingo",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "D",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/duolingo-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "duolingo",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Duolingo",
      "handle": "@duolingo",
      "avatar": "/poc-bencma/logos/tech/duolingo-logo.webp",
      "link": "https://bencma.com/brand/duolingo/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/duolingo-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/duolingo-post-01.webp",
      "/poc-bencma/posts/tech/duolingo-post-02.webp",
      "/poc-bencma/posts/tech/duolingo-story-01.webp",
      "/poc-bencma/posts/tech/duolingo-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/duolingo/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "duolingo",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/duolingo-logo.webp",
      "logoRelativePath": "logos/tech/duolingo-logo.webp",
      "postFile": "/poc-bencma/posts/tech/duolingo-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "duolingo-post-01.webp",
          "relativePath": "posts/tech/duolingo-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/duolingo-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "duolingo-post-02.webp",
          "relativePath": "posts/tech/duolingo-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/duolingo-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "duolingo-story-01.webp",
          "relativePath": "posts/tech/duolingo-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/duolingo-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "duolingo-story-02.webp",
          "relativePath": "posts/tech/duolingo-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/duolingo-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-044",
    "title": "Gojek — Tech Visual Reference",
    "brandId": "brand-gojek",
    "brand": {
      "id": "brand-gojek",
      "name": "Gojek",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "G",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/gojek-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "gojek",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Gojek",
      "handle": "@gojek",
      "avatar": "/poc-bencma/logos/tech/gojek-logo.webp",
      "link": "https://bencma.com/brand/gojek/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/gojek-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/gojek-post-01.webp",
      "/poc-bencma/posts/tech/gojek-post-02.webp",
      "/poc-bencma/posts/tech/gojek-story-01.webp",
      "/poc-bencma/posts/tech/gojek-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/gojek/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "gojek",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/gojek-logo.webp",
      "logoRelativePath": "logos/tech/gojek-logo.webp",
      "postFile": "/poc-bencma/posts/tech/gojek-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "gojek-post-01.webp",
          "relativePath": "posts/tech/gojek-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/gojek-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "gojek-post-02.webp",
          "relativePath": "posts/tech/gojek-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/gojek-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "gojek-story-01.webp",
          "relativePath": "posts/tech/gojek-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/gojek-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "gojek-story-02.webp",
          "relativePath": "posts/tech/gojek-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/gojek-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-045",
    "title": "Tokopedia — Tech Visual Reference",
    "brandId": "brand-tokopedia",
    "brand": {
      "id": "brand-tokopedia",
      "name": "Tokopedia",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "T",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/tokopedia-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "tokopedia",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Tokopedia",
      "handle": "@tokopedia",
      "avatar": "/poc-bencma/logos/tech/tokopedia-logo.webp",
      "link": "https://bencma.com/brand/tokopedia/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/tokopedia-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/tokopedia-post-01.webp",
      "/poc-bencma/posts/tech/tokopedia-post-02.webp",
      "/poc-bencma/posts/tech/tokopedia-story-01.webp",
      "/poc-bencma/posts/tech/tokopedia-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/tokopedia/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "tokopedia",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/tokopedia-logo.webp",
      "logoRelativePath": "logos/tech/tokopedia-logo.webp",
      "postFile": "/poc-bencma/posts/tech/tokopedia-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "tokopedia-post-01.webp",
          "relativePath": "posts/tech/tokopedia-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/tokopedia-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "tokopedia-post-02.webp",
          "relativePath": "posts/tech/tokopedia-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/tokopedia-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "tokopedia-story-01.webp",
          "relativePath": "posts/tech/tokopedia-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/tokopedia-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "tokopedia-story-02.webp",
          "relativePath": "posts/tech/tokopedia-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/tokopedia-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-046",
    "title": "Traveloka — Tech Visual Reference",
    "brandId": "brand-traveloka",
    "brand": {
      "id": "brand-traveloka",
      "name": "Traveloka",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "T",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/traveloka-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "traveloka",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Traveloka",
      "handle": "@traveloka",
      "avatar": "/poc-bencma/logos/tech/traveloka-logo.webp",
      "link": "https://bencma.com/brand/traveloka/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/traveloka-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/traveloka-post-01.webp",
      "/poc-bencma/posts/tech/traveloka-post-02.webp",
      "/poc-bencma/posts/tech/traveloka-story-01.webp",
      "/poc-bencma/posts/tech/traveloka-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/traveloka/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "traveloka",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/traveloka-logo.webp",
      "logoRelativePath": "logos/tech/traveloka-logo.webp",
      "postFile": "/poc-bencma/posts/tech/traveloka-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "traveloka-post-01.webp",
          "relativePath": "posts/tech/traveloka-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/traveloka-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "traveloka-post-02.webp",
          "relativePath": "posts/tech/traveloka-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/traveloka-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "traveloka-story-01.webp",
          "relativePath": "posts/tech/traveloka-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/traveloka-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "traveloka-story-02.webp",
          "relativePath": "posts/tech/traveloka-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/traveloka-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-047",
    "title": "Tiket.com — Tech Visual Reference",
    "brandId": "brand-tiket-com",
    "brand": {
      "id": "brand-tiket-com",
      "name": "Tiket.com",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "T",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/tiket-com-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "tiket.com",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Tiket.com",
      "handle": "@tiket.com",
      "avatar": "/poc-bencma/logos/tech/tiket-com-logo.webp",
      "link": "https://bencma.com/brand/tiket-com/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/tiket-com-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/tiket-com-post-01.webp",
      "/poc-bencma/posts/tech/tiket-com-post-02.webp",
      "/poc-bencma/posts/tech/tiket-com-story-01.webp",
      "/poc-bencma/posts/tech/tiket-com-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/tiket-com/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "tiket-com",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/tiket-com-logo.webp",
      "logoRelativePath": "logos/tech/tiket-com-logo.webp",
      "postFile": "/poc-bencma/posts/tech/tiket-com-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "tiket-com-post-01.webp",
          "relativePath": "posts/tech/tiket-com-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/tiket-com-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "tiket-com-post-02.webp",
          "relativePath": "posts/tech/tiket-com-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/tiket-com-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "tiket-com-story-01.webp",
          "relativePath": "posts/tech/tiket-com-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/tiket-com-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "tiket-com-story-02.webp",
          "relativePath": "posts/tech/tiket-com-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/tiket-com-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-048",
    "title": "Accurate — Tech Visual Reference",
    "brandId": "brand-accurate",
    "brand": {
      "id": "brand-accurate",
      "name": "Accurate",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "A",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/accurate-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "accurate",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Accurate",
      "handle": "@accurate",
      "avatar": "/poc-bencma/logos/tech/accurate-logo.webp",
      "link": "https://bencma.com/brand/accurate/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/accurate-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/accurate-post-01.webp",
      "/poc-bencma/posts/tech/accurate-post-02.webp",
      "/poc-bencma/posts/tech/accurate-story-01.webp",
      "/poc-bencma/posts/tech/accurate-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/accurate/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "accurate",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/accurate-logo.webp",
      "logoRelativePath": "logos/tech/accurate-logo.webp",
      "postFile": "/poc-bencma/posts/tech/accurate-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "accurate-post-01.webp",
          "relativePath": "posts/tech/accurate-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/accurate-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "accurate-post-02.webp",
          "relativePath": "posts/tech/accurate-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/accurate-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "accurate-story-01.webp",
          "relativePath": "posts/tech/accurate-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/accurate-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "accurate-story-02.webp",
          "relativePath": "posts/tech/accurate-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/accurate-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-049",
    "title": "Sayurbox — Tech Visual Reference",
    "brandId": "brand-sayurbox",
    "brand": {
      "id": "brand-sayurbox",
      "name": "Sayurbox",
      "description": "Curated Tech brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Tech",
      "logoText": "S",
      "logoBg": "#111827",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/tech/sayurbox-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "sayurbox",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Sayurbox",
      "handle": "@sayurbox",
      "avatar": "/poc-bencma/logos/tech/sayurbox-logo.webp",
      "link": "https://bencma.com/brand/sayurbox/posts"
    },
    "coverImage": "/poc-bencma/posts/tech/sayurbox-post-01.webp",
    "images": [
      "/poc-bencma/posts/tech/sayurbox-post-01.webp",
      "/poc-bencma/posts/tech/sayurbox-post-02.webp",
      "/poc-bencma/posts/tech/sayurbox-story-01.webp",
      "/poc-bencma/posts/tech/sayurbox-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/sayurbox/posts",
    "industry": "Tech",
    "category": "Tech",
    "style": [
      "Modern SaaS",
      "Clean",
      "Typography"
    ],
    "colors": [
      "#111827",
      "#3B82F6",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "sayurbox",
      "categorySlug": "tech",
      "logoFile": "/poc-bencma/logos/tech/sayurbox-logo.webp",
      "logoRelativePath": "logos/tech/sayurbox-logo.webp",
      "postFile": "/poc-bencma/posts/tech/sayurbox-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "sayurbox-post-01.webp",
          "relativePath": "posts/tech/sayurbox-post-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/sayurbox-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "sayurbox-post-02.webp",
          "relativePath": "posts/tech/sayurbox-post-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/sayurbox-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "sayurbox-story-01.webp",
          "relativePath": "posts/tech/sayurbox-story-01.webp",
          "publicUrl": "/poc-bencma/posts/tech/sayurbox-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "sayurbox-story-02.webp",
          "relativePath": "posts/tech/sayurbox-story-02.webp",
          "publicUrl": "/poc-bencma/posts/tech/sayurbox-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-050",
    "title": "Tiffany and Co — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-tiffany-and-co",
    "brand": {
      "id": "brand-tiffany-and-co",
      "name": "Tiffany and Co",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "TA",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/tiffany-and-co-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "tiffany.and.co",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Tiffany and Co",
      "handle": "@tiffany.and.co",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/tiffany-and-co-logo.webp",
      "link": "https://bencma.com/brand/tiffany-and-co/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/tiffany-and-co/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "tiffany-and-co",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/tiffany-and-co-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/tiffany-and-co-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "tiffany-and-co-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/tiffany-and-co-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "tiffany-and-co-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/tiffany-and-co-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "tiffany-and-co-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/tiffany-and-co-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "tiffany-and-co-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/tiffany-and-co-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tiffany-and-co-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-051",
    "title": "Shokz USA — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-shokz-usa",
    "brand": {
      "id": "brand-shokz-usa",
      "name": "Shokz USA",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "SU",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/shokz-usa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "shokz.usa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Shokz USA",
      "handle": "@shokz.usa",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/shokz-usa-logo.webp",
      "link": "https://bencma.com/brand/shokz-usa/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/shokz-usa-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/shokz-usa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/shokz-usa/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "shokz-usa",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/shokz-usa-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/shokz-usa-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "shokz-usa-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/shokz-usa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "shokz-usa-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/shokz-usa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "shokz-usa-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/shokz-usa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "shokz-usa-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/shokz-usa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/shokz-usa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-052",
    "title": "Tome Ame — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-tome-ame",
    "brand": {
      "id": "brand-tome-ame",
      "name": "Tome Ame",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "TA",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/tome-ame-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "tome.ame",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Tome Ame",
      "handle": "@tome.ame",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/tome-ame-logo.webp",
      "link": "https://bencma.com/brand/tome-ame/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/tome-ame-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/tome-ame-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/tome-ame/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "tome-ame",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/tome-ame-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/tome-ame-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "tome-ame-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/tome-ame-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "tome-ame-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/tome-ame-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tome-ame-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "tome-ame-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/tome-ame-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tome-ame-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "tome-ame-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/tome-ame-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/tome-ame-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-053",
    "title": "Sovlo — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-sovlo",
    "brand": {
      "id": "brand-sovlo",
      "name": "Sovlo",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "S",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/sovlo-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "sovlo",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Sovlo",
      "handle": "@sovlo",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/sovlo-logo.webp",
      "link": "https://bencma.com/brand/sovlo/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/sovlo-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/sovlo-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/sovlo-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/sovlo-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/sovlo-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/sovlo/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "sovlo",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/sovlo-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/sovlo-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/sovlo-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "sovlo-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/sovlo-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/sovlo-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "sovlo-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/sovlo-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/sovlo-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "sovlo-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/sovlo-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/sovlo-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "sovlo-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/sovlo-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/sovlo-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-054",
    "title": "Aerostreet — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-aerostreet",
    "brand": {
      "id": "brand-aerostreet",
      "name": "Aerostreet",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "A",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/aerostreet-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "aerostreet",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Aerostreet",
      "handle": "@aerostreet",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/aerostreet-logo.webp",
      "link": "https://bencma.com/brand/aerostreet/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/aerostreet-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/aerostreet-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/aerostreet/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "aerostreet",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/aerostreet-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/aerostreet-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "aerostreet-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/aerostreet-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "aerostreet-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/aerostreet-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/aerostreet-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "aerostreet-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/aerostreet-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/aerostreet-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "aerostreet-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/aerostreet-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/aerostreet-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-055",
    "title": "Brodo — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-brodo",
    "brand": {
      "id": "brand-brodo",
      "name": "Brodo",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "B",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/brodo-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "brodo",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Brodo",
      "handle": "@brodo",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/brodo-logo.webp",
      "link": "https://bencma.com/brand/brodo/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/brodo-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/brodo-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/brodo-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/brodo-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/brodo-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/brodo/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "brodo",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/brodo-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/brodo-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/brodo-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "brodo-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/brodo-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/brodo-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "brodo-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/brodo-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/brodo-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "brodo-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/brodo-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/brodo-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "brodo-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/brodo-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/brodo-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-056",
    "title": "Telusur Kultur — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-telusur-kultur",
    "brand": {
      "id": "brand-telusur-kultur",
      "name": "Telusur Kultur",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "TK",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/telusur-kultur-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "telusur.kultur",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Telusur Kultur",
      "handle": "@telusur.kultur",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/telusur-kultur-logo.webp",
      "link": "https://bencma.com/brand/telusur-kultur/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/telusur-kultur/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "telusur-kultur",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/telusur-kultur-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/telusur-kultur-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "telusur-kultur-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/telusur-kultur-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "telusur-kultur-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/telusur-kultur-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "telusur-kultur-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/telusur-kultur-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "telusur-kultur-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/telusur-kultur-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/telusur-kultur-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-057",
    "title": "Erigo — Fashion & Lifestyle Visual Reference",
    "brandId": "brand-erigo",
    "brand": {
      "id": "brand-erigo",
      "name": "Erigo",
      "description": "Curated Fashion & Lifestyle brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Fashion & Lifestyle",
      "logoText": "E",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/fashion-lifestyle/erigo-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "erigo",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Erigo",
      "handle": "@erigo",
      "avatar": "/poc-bencma/logos/fashion-lifestyle/erigo-logo.webp",
      "link": "https://bencma.com/brand/erigo/posts"
    },
    "coverImage": "/poc-bencma/posts/fashion-lifestyle/erigo-post-01.webp",
    "images": [
      "/poc-bencma/posts/fashion-lifestyle/erigo-post-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/erigo-post-02.webp",
      "/poc-bencma/posts/fashion-lifestyle/erigo-story-01.webp",
      "/poc-bencma/posts/fashion-lifestyle/erigo-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/erigo/posts",
    "industry": "Fashion & Lifestyle",
    "category": "Fashion & Lifestyle",
    "style": [
      "Editorial",
      "Lifestyle",
      "Minimalist"
    ],
    "colors": [
      "#F5F3EF",
      "#7C6A58",
      "#18181B"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "erigo",
      "categorySlug": "fashion-lifestyle",
      "logoFile": "/poc-bencma/logos/fashion-lifestyle/erigo-logo.webp",
      "logoRelativePath": "logos/fashion-lifestyle/erigo-logo.webp",
      "postFile": "/poc-bencma/posts/fashion-lifestyle/erigo-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "erigo-post-01.webp",
          "relativePath": "posts/fashion-lifestyle/erigo-post-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/erigo-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "erigo-post-02.webp",
          "relativePath": "posts/fashion-lifestyle/erigo-post-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/erigo-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "erigo-story-01.webp",
          "relativePath": "posts/fashion-lifestyle/erigo-story-01.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/erigo-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "erigo-story-02.webp",
          "relativePath": "posts/fashion-lifestyle/erigo-story-02.webp",
          "publicUrl": "/poc-bencma/posts/fashion-lifestyle/erigo-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-058",
    "title": "MUJI — Home & Living Visual Reference",
    "brandId": "brand-muji",
    "brand": {
      "id": "brand-muji",
      "name": "MUJI",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "M",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/muji-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "muji",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "MUJI",
      "handle": "@muji",
      "avatar": "/poc-bencma/logos/home-living/muji-logo.webp",
      "link": "https://bencma.com/brand/muji/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/muji-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/muji-post-01.webp",
      "/poc-bencma/posts/home-living/muji-post-02.webp",
      "/poc-bencma/posts/home-living/muji-story-01.webp",
      "/poc-bencma/posts/home-living/muji-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/muji/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "muji",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/muji-logo.webp",
      "logoRelativePath": "logos/home-living/muji-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/muji-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "muji-post-01.webp",
          "relativePath": "posts/home-living/muji-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/muji-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "muji-post-02.webp",
          "relativePath": "posts/home-living/muji-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/muji-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "muji-story-01.webp",
          "relativePath": "posts/home-living/muji-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/muji-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "muji-story-02.webp",
          "relativePath": "posts/home-living/muji-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/muji-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-059",
    "title": "IKEA Korea — Home & Living Visual Reference",
    "brandId": "brand-ikea-korea",
    "brand": {
      "id": "brand-ikea-korea",
      "name": "IKEA Korea",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "IK",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/ikea-korea-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ikea.korea",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "IKEA Korea",
      "handle": "@ikea.korea",
      "avatar": "/poc-bencma/logos/home-living/ikea-korea-logo.webp",
      "link": "https://bencma.com/brand/ikea-korea/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/ikea-korea-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/ikea-korea-post-01.webp",
      "/poc-bencma/posts/home-living/ikea-korea-post-02.webp",
      "/poc-bencma/posts/home-living/ikea-korea-story-01.webp",
      "/poc-bencma/posts/home-living/ikea-korea-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ikea-korea/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ikea-korea",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/ikea-korea-logo.webp",
      "logoRelativePath": "logos/home-living/ikea-korea-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/ikea-korea-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ikea-korea-post-01.webp",
          "relativePath": "posts/home-living/ikea-korea-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ikea-korea-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ikea-korea-post-02.webp",
          "relativePath": "posts/home-living/ikea-korea-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ikea-korea-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "ikea-korea-story-01.webp",
          "relativePath": "posts/home-living/ikea-korea-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ikea-korea-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "ikea-korea-story-02.webp",
          "relativePath": "posts/home-living/ikea-korea-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ikea-korea-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-060",
    "title": "Dekoruma — Home & Living Visual Reference",
    "brandId": "brand-dekoruma",
    "brand": {
      "id": "brand-dekoruma",
      "name": "Dekoruma",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "D",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/dekoruma-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "dekoruma",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Dekoruma",
      "handle": "@dekoruma",
      "avatar": "/poc-bencma/logos/home-living/dekoruma-logo.webp",
      "link": "https://bencma.com/brand/dekoruma/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/dekoruma-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/dekoruma-post-01.webp",
      "/poc-bencma/posts/home-living/dekoruma-post-02.webp",
      "/poc-bencma/posts/home-living/dekoruma-story-01.webp",
      "/poc-bencma/posts/home-living/dekoruma-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/dekoruma/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "dekoruma",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/dekoruma-logo.webp",
      "logoRelativePath": "logos/home-living/dekoruma-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/dekoruma-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "dekoruma-post-01.webp",
          "relativePath": "posts/home-living/dekoruma-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/dekoruma-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "dekoruma-post-02.webp",
          "relativePath": "posts/home-living/dekoruma-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/dekoruma-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "dekoruma-story-01.webp",
          "relativePath": "posts/home-living/dekoruma-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/dekoruma-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "dekoruma-story-02.webp",
          "relativePath": "posts/home-living/dekoruma-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/dekoruma-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-061",
    "title": "Informa — Home & Living Visual Reference",
    "brandId": "brand-informa",
    "brand": {
      "id": "brand-informa",
      "name": "Informa",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "I",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/informa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "informa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Informa",
      "handle": "@informa",
      "avatar": "/poc-bencma/logos/home-living/informa-logo.webp",
      "link": "https://bencma.com/brand/informa/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/informa-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/informa-post-01.webp",
      "/poc-bencma/posts/home-living/informa-post-02.webp",
      "/poc-bencma/posts/home-living/informa-story-01.webp",
      "/poc-bencma/posts/home-living/informa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/informa/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "informa",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/informa-logo.webp",
      "logoRelativePath": "logos/home-living/informa-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/informa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "informa-post-01.webp",
          "relativePath": "posts/home-living/informa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/informa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "informa-post-02.webp",
          "relativePath": "posts/home-living/informa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/informa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "informa-story-01.webp",
          "relativePath": "posts/home-living/informa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/informa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "informa-story-02.webp",
          "relativePath": "posts/home-living/informa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/informa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-062",
    "title": "Ruparupa — Home & Living Visual Reference",
    "brandId": "brand-ruparupa",
    "brand": {
      "id": "brand-ruparupa",
      "name": "Ruparupa",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "R",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/ruparupa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ruparupa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Ruparupa",
      "handle": "@ruparupa",
      "avatar": "/poc-bencma/logos/home-living/ruparupa-logo.webp",
      "link": "https://bencma.com/brand/ruparupa/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/ruparupa-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/ruparupa-post-01.webp",
      "/poc-bencma/posts/home-living/ruparupa-post-02.webp",
      "/poc-bencma/posts/home-living/ruparupa-story-01.webp",
      "/poc-bencma/posts/home-living/ruparupa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ruparupa/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ruparupa",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/ruparupa-logo.webp",
      "logoRelativePath": "logos/home-living/ruparupa-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/ruparupa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ruparupa-post-01.webp",
          "relativePath": "posts/home-living/ruparupa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ruparupa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ruparupa-post-02.webp",
          "relativePath": "posts/home-living/ruparupa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ruparupa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "ruparupa-story-01.webp",
          "relativePath": "posts/home-living/ruparupa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ruparupa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "ruparupa-story-02.webp",
          "relativePath": "posts/home-living/ruparupa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/ruparupa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-063",
    "title": "Kanggo — Home & Living Visual Reference",
    "brandId": "brand-kanggo",
    "brand": {
      "id": "brand-kanggo",
      "name": "Kanggo",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "K",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/kanggo-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "kanggo",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Kanggo",
      "handle": "@kanggo",
      "avatar": "/poc-bencma/logos/home-living/kanggo-logo.webp",
      "link": "https://bencma.com/brand/kanggo/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/kanggo-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/kanggo-post-01.webp",
      "/poc-bencma/posts/home-living/kanggo-post-02.webp",
      "/poc-bencma/posts/home-living/kanggo-story-01.webp",
      "/poc-bencma/posts/home-living/kanggo-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/kanggo/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "kanggo",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/kanggo-logo.webp",
      "logoRelativePath": "logos/home-living/kanggo-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/kanggo-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "kanggo-post-01.webp",
          "relativePath": "posts/home-living/kanggo-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/kanggo-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "kanggo-post-02.webp",
          "relativePath": "posts/home-living/kanggo-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/kanggo-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "kanggo-story-01.webp",
          "relativePath": "posts/home-living/kanggo-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/kanggo-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "kanggo-story-02.webp",
          "relativePath": "posts/home-living/kanggo-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/kanggo-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-064",
    "title": "Uwitan — Home & Living Visual Reference",
    "brandId": "brand-uwitan",
    "brand": {
      "id": "brand-uwitan",
      "name": "Uwitan",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "U",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/uwitan-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "uwitan",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Uwitan",
      "handle": "@uwitan",
      "avatar": "/poc-bencma/logos/home-living/uwitan-logo.webp",
      "link": "https://bencma.com/brand/uwitan/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/uwitan-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/uwitan-post-01.webp",
      "/poc-bencma/posts/home-living/uwitan-post-02.webp",
      "/poc-bencma/posts/home-living/uwitan-story-01.webp",
      "/poc-bencma/posts/home-living/uwitan-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/uwitan/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "uwitan",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/uwitan-logo.webp",
      "logoRelativePath": "logos/home-living/uwitan-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/uwitan-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "uwitan-post-01.webp",
          "relativePath": "posts/home-living/uwitan-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/uwitan-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "uwitan-post-02.webp",
          "relativePath": "posts/home-living/uwitan-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/uwitan-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "uwitan-story-01.webp",
          "relativePath": "posts/home-living/uwitan-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/uwitan-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "uwitan-story-02.webp",
          "relativePath": "posts/home-living/uwitan-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/uwitan-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-065",
    "title": "Cypruz Kitchenware — Home & Living Visual Reference",
    "brandId": "brand-cypruz-kitchenware",
    "brand": {
      "id": "brand-cypruz-kitchenware",
      "name": "Cypruz Kitchenware",
      "description": "Curated Home & Living brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Home & Living",
      "logoText": "CK",
      "logoBg": "#F5F3EF",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/home-living/cypruz-kitchenware-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "cypruz.kitchenware",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Cypruz Kitchenware",
      "handle": "@cypruz.kitchenware",
      "avatar": "/poc-bencma/logos/home-living/cypruz-kitchenware-logo.webp",
      "link": "https://bencma.com/brand/cypruz-kitchenware/posts"
    },
    "coverImage": "/poc-bencma/posts/home-living/cypruz-kitchenware-post-01.webp",
    "images": [
      "/poc-bencma/posts/home-living/cypruz-kitchenware-post-01.webp",
      "/poc-bencma/posts/home-living/cypruz-kitchenware-post-02.webp",
      "/poc-bencma/posts/home-living/cypruz-kitchenware-story-01.webp",
      "/poc-bencma/posts/home-living/cypruz-kitchenware-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/cypruz-kitchenware/posts",
    "industry": "Home & Living",
    "category": "Home & Living",
    "style": [
      "Interior",
      "Minimalist",
      "Warm Tone"
    ],
    "colors": [
      "#F5F3EF",
      "#0EA5A4",
      "#262626"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "cypruz-kitchenware",
      "categorySlug": "home-living",
      "logoFile": "/poc-bencma/logos/home-living/cypruz-kitchenware-logo.webp",
      "logoRelativePath": "logos/home-living/cypruz-kitchenware-logo.webp",
      "postFile": "/poc-bencma/posts/home-living/cypruz-kitchenware-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "cypruz-kitchenware-post-01.webp",
          "relativePath": "posts/home-living/cypruz-kitchenware-post-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/cypruz-kitchenware-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "cypruz-kitchenware-post-02.webp",
          "relativePath": "posts/home-living/cypruz-kitchenware-post-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/cypruz-kitchenware-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "cypruz-kitchenware-story-01.webp",
          "relativePath": "posts/home-living/cypruz-kitchenware-story-01.webp",
          "publicUrl": "/poc-bencma/posts/home-living/cypruz-kitchenware-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "cypruz-kitchenware-story-02.webp",
          "relativePath": "posts/home-living/cypruz-kitchenware-story-02.webp",
          "publicUrl": "/poc-bencma/posts/home-living/cypruz-kitchenware-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-066",
    "title": "Target Logistics — Services Visual Reference",
    "brandId": "brand-target-logistics",
    "brand": {
      "id": "brand-target-logistics",
      "name": "Target Logistics",
      "description": "Curated Services brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Services",
      "logoText": "TL",
      "logoBg": "#1E3A8A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/services/target-logistics-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "target.logistics",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Target Logistics",
      "handle": "@target.logistics",
      "avatar": "/poc-bencma/logos/services/target-logistics-logo.webp",
      "link": "https://bencma.com/brand/target-logistics/posts"
    },
    "coverImage": "/poc-bencma/posts/services/target-logistics-post-01.webp",
    "images": [
      "/poc-bencma/posts/services/target-logistics-post-01.webp",
      "/poc-bencma/posts/services/target-logistics-post-02.webp",
      "/poc-bencma/posts/services/target-logistics-post-03.webp",
      "/poc-bencma/posts/services/target-logistics-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/target-logistics/posts",
    "industry": "Services",
    "category": "Services",
    "style": [
      "Structured",
      "Clean",
      "Informative"
    ],
    "colors": [
      "#1E3A8A",
      "#0284C7",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "target-logistics",
      "categorySlug": "services",
      "logoFile": "/poc-bencma/logos/services/target-logistics-logo.webp",
      "logoRelativePath": "logos/services/target-logistics-logo.webp",
      "postFile": "/poc-bencma/posts/services/target-logistics-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "target-logistics-post-01.webp",
          "relativePath": "posts/services/target-logistics-post-01.webp",
          "publicUrl": "/poc-bencma/posts/services/target-logistics-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "target-logistics-post-02.webp",
          "relativePath": "posts/services/target-logistics-post-02.webp",
          "publicUrl": "/poc-bencma/posts/services/target-logistics-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "target-logistics-post-03.webp",
          "relativePath": "posts/services/target-logistics-post-03.webp",
          "publicUrl": "/poc-bencma/posts/services/target-logistics-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "target-logistics-post-04.webp",
          "relativePath": "posts/services/target-logistics-post-04.webp",
          "publicUrl": "/poc-bencma/posts/services/target-logistics-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-067",
    "title": "Watr — Services Visual Reference",
    "brandId": "brand-watr",
    "brand": {
      "id": "brand-watr",
      "name": "Watr",
      "description": "Curated Services brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Services",
      "logoText": "W",
      "logoBg": "#1E3A8A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/services/watr-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "watr",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Watr",
      "handle": "@watr",
      "avatar": "/poc-bencma/logos/services/watr-logo.webp",
      "link": "https://bencma.com/brand/watr/posts"
    },
    "coverImage": "/poc-bencma/posts/services/watr-post-01.webp",
    "images": [
      "/poc-bencma/posts/services/watr-post-01.webp",
      "/poc-bencma/posts/services/watr-post-02.webp",
      "/poc-bencma/posts/services/watr-post-03.webp",
      "/poc-bencma/posts/services/watr-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/watr/posts",
    "industry": "Services",
    "category": "Services",
    "style": [
      "Structured",
      "Clean",
      "Informative"
    ],
    "colors": [
      "#1E3A8A",
      "#0284C7",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "watr",
      "categorySlug": "services",
      "logoFile": "/poc-bencma/logos/services/watr-logo.webp",
      "logoRelativePath": "logos/services/watr-logo.webp",
      "postFile": "/poc-bencma/posts/services/watr-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "watr-post-01.webp",
          "relativePath": "posts/services/watr-post-01.webp",
          "publicUrl": "/poc-bencma/posts/services/watr-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "watr-post-02.webp",
          "relativePath": "posts/services/watr-post-02.webp",
          "publicUrl": "/poc-bencma/posts/services/watr-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "watr-post-03.webp",
          "relativePath": "posts/services/watr-post-03.webp",
          "publicUrl": "/poc-bencma/posts/services/watr-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "watr-post-04.webp",
          "relativePath": "posts/services/watr-post-04.webp",
          "publicUrl": "/poc-bencma/posts/services/watr-post-04.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-068",
    "title": "YAS Printing Indonesia — Services Visual Reference",
    "brandId": "brand-yas-printing-indonesia",
    "brand": {
      "id": "brand-yas-printing-indonesia",
      "name": "YAS Printing Indonesia",
      "description": "Curated Services brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Services",
      "logoText": "YP",
      "logoBg": "#1E3A8A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/services/yas-printing-indonesia-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "yas.printing.indonesia",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "YAS Printing Indonesia",
      "handle": "@yas.printing.indonesia",
      "avatar": "/poc-bencma/logos/services/yas-printing-indonesia-logo.webp",
      "link": "https://bencma.com/brand/yas-printing-indonesia/posts"
    },
    "coverImage": "/poc-bencma/posts/services/yas-printing-indonesia-post-01.webp",
    "images": [
      "/poc-bencma/posts/services/yas-printing-indonesia-post-01.webp",
      "/poc-bencma/posts/services/yas-printing-indonesia-post-02.webp",
      "/poc-bencma/posts/services/yas-printing-indonesia-story-01.webp",
      "/poc-bencma/posts/services/yas-printing-indonesia-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/yas-printing-indonesia/posts",
    "industry": "Services",
    "category": "Services",
    "style": [
      "Structured",
      "Clean",
      "Informative"
    ],
    "colors": [
      "#1E3A8A",
      "#0284C7",
      "#F8FAFC"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "yas-printing-indonesia",
      "categorySlug": "services",
      "logoFile": "/poc-bencma/logos/services/yas-printing-indonesia-logo.webp",
      "logoRelativePath": "logos/services/yas-printing-indonesia-logo.webp",
      "postFile": "/poc-bencma/posts/services/yas-printing-indonesia-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "yas-printing-indonesia-post-01.webp",
          "relativePath": "posts/services/yas-printing-indonesia-post-01.webp",
          "publicUrl": "/poc-bencma/posts/services/yas-printing-indonesia-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "yas-printing-indonesia-post-02.webp",
          "relativePath": "posts/services/yas-printing-indonesia-post-02.webp",
          "publicUrl": "/poc-bencma/posts/services/yas-printing-indonesia-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "yas-printing-indonesia-story-01.webp",
          "relativePath": "posts/services/yas-printing-indonesia-story-01.webp",
          "publicUrl": "/poc-bencma/posts/services/yas-printing-indonesia-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "yas-printing-indonesia-story-02.webp",
          "relativePath": "posts/services/yas-printing-indonesia-story-02.webp",
          "publicUrl": "/poc-bencma/posts/services/yas-printing-indonesia-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-069",
    "title": "Billa Creative — Creative Agency Visual Reference",
    "brandId": "brand-billa-creative",
    "brand": {
      "id": "brand-billa-creative",
      "name": "Billa Creative",
      "description": "Curated Creative Agency brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Creative Agency",
      "logoText": "BC",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/creative-agency/billa-creative-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "billa.creative",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Billa Creative",
      "handle": "@billa.creative",
      "avatar": "/poc-bencma/logos/creative-agency/billa-creative-logo.webp",
      "link": "https://bencma.com/brand/billa-creative/posts"
    },
    "coverImage": "/poc-bencma/posts/creative-agency/billa-creative-post-01.webp",
    "images": [
      "/poc-bencma/posts/creative-agency/billa-creative-post-01.webp",
      "/poc-bencma/posts/creative-agency/billa-creative-post-02.webp",
      "/poc-bencma/posts/creative-agency/billa-creative-story-01.webp",
      "/poc-bencma/posts/creative-agency/billa-creative-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/billa-creative/posts",
    "industry": "Creative Agency",
    "category": "Creative Agency",
    "style": [
      "Swiss Grid",
      "Typography",
      "Editorial"
    ],
    "colors": [
      "#09090B",
      "#F4F4F5",
      "#EF4444"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "billa-creative",
      "categorySlug": "creative-agency",
      "logoFile": "/poc-bencma/logos/creative-agency/billa-creative-logo.webp",
      "logoRelativePath": "logos/creative-agency/billa-creative-logo.webp",
      "postFile": "/poc-bencma/posts/creative-agency/billa-creative-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "billa-creative-post-01.webp",
          "relativePath": "posts/creative-agency/billa-creative-post-01.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/billa-creative-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "billa-creative-post-02.webp",
          "relativePath": "posts/creative-agency/billa-creative-post-02.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/billa-creative-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "billa-creative-story-01.webp",
          "relativePath": "posts/creative-agency/billa-creative-story-01.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/billa-creative-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "billa-creative-story-02.webp",
          "relativePath": "posts/creative-agency/billa-creative-story-02.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/billa-creative-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-070",
    "title": "Dimensi Studio — Creative Agency Visual Reference",
    "brandId": "brand-dimensi-studio",
    "brand": {
      "id": "brand-dimensi-studio",
      "name": "Dimensi Studio",
      "description": "Curated Creative Agency brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Creative Agency",
      "logoText": "DS",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/creative-agency/dimensi-studio-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "dimensi.studio",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Dimensi Studio",
      "handle": "@dimensi.studio",
      "avatar": "/poc-bencma/logos/creative-agency/dimensi-studio-logo.webp",
      "link": "https://bencma.com/brand/dimensi-studio/posts"
    },
    "coverImage": "/poc-bencma/posts/creative-agency/dimensi-studio-post-01.webp",
    "images": [
      "/poc-bencma/posts/creative-agency/dimensi-studio-post-01.webp",
      "/poc-bencma/posts/creative-agency/dimensi-studio-post-02.webp",
      "/poc-bencma/posts/creative-agency/dimensi-studio-story-01.webp",
      "/poc-bencma/posts/creative-agency/dimensi-studio-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/dimensi-studio/posts",
    "industry": "Creative Agency",
    "category": "Creative Agency",
    "style": [
      "Swiss Grid",
      "Typography",
      "Editorial"
    ],
    "colors": [
      "#09090B",
      "#F4F4F5",
      "#EF4444"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "dimensi-studio",
      "categorySlug": "creative-agency",
      "logoFile": "/poc-bencma/logos/creative-agency/dimensi-studio-logo.webp",
      "logoRelativePath": "logos/creative-agency/dimensi-studio-logo.webp",
      "postFile": "/poc-bencma/posts/creative-agency/dimensi-studio-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "dimensi-studio-post-01.webp",
          "relativePath": "posts/creative-agency/dimensi-studio-post-01.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/dimensi-studio-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "dimensi-studio-post-02.webp",
          "relativePath": "posts/creative-agency/dimensi-studio-post-02.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/dimensi-studio-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "dimensi-studio-story-01.webp",
          "relativePath": "posts/creative-agency/dimensi-studio-story-01.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/dimensi-studio-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "dimensi-studio-story-02.webp",
          "relativePath": "posts/creative-agency/dimensi-studio-story-02.webp",
          "publicUrl": "/poc-bencma/posts/creative-agency/dimensi-studio-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-071",
    "title": "Pahamify — Education Visual Reference",
    "brandId": "brand-pahamify",
    "brand": {
      "id": "brand-pahamify",
      "name": "Pahamify",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "P",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/pahamify-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "pahamify",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Pahamify",
      "handle": "@pahamify",
      "avatar": "/poc-bencma/logos/education/pahamify-logo.webp",
      "link": "https://bencma.com/brand/pahamify/posts"
    },
    "coverImage": "/poc-bencma/posts/education/pahamify-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/pahamify-post-01.webp",
      "/poc-bencma/posts/education/pahamify-post-02.webp",
      "/poc-bencma/posts/education/pahamify-story-01.webp",
      "/poc-bencma/posts/education/pahamify-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/pahamify/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "pahamify",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/pahamify-logo.webp",
      "logoRelativePath": "logos/education/pahamify-logo.webp",
      "postFile": "/poc-bencma/posts/education/pahamify-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "pahamify-post-01.webp",
          "relativePath": "posts/education/pahamify-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/pahamify-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "pahamify-post-02.webp",
          "relativePath": "posts/education/pahamify-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/pahamify-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "pahamify-story-01.webp",
          "relativePath": "posts/education/pahamify-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/pahamify-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "pahamify-story-02.webp",
          "relativePath": "posts/education/pahamify-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/pahamify-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-072",
    "title": "Faculty of Fine Arts and Design - Sebelas Maret University — Education Visual Reference",
    "brandId": "brand-fsrd-uns",
    "brand": {
      "id": "brand-fsrd-uns",
      "name": "Faculty of Fine Arts and Design - Sebelas Maret University",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "FO",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/fsrd-uns-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "fsrd.uns",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Faculty of Fine Arts and Design - Sebelas Maret University",
      "handle": "@fsrd.uns",
      "avatar": "/poc-bencma/logos/education/fsrd-uns-logo.webp",
      "link": "https://bencma.com/brand/faculty-of-fine-arts-and-design-sebelas-maret-university/posts"
    },
    "coverImage": "/poc-bencma/posts/education/fsrd-uns-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/fsrd-uns-post-01.webp",
      "/poc-bencma/posts/education/fsrd-uns-post-02.webp",
      "/poc-bencma/posts/education/fsrd-uns-story-01.webp",
      "/poc-bencma/posts/education/fsrd-uns-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/faculty-of-fine-arts-and-design-sebelas-maret-university/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "faculty-of-fine-arts-and-design-sebelas-maret-university",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/fsrd-uns-logo.webp",
      "logoRelativePath": "logos/education/fsrd-uns-logo.webp",
      "postFile": "/poc-bencma/posts/education/fsrd-uns-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "fsrd-uns-post-01.webp",
          "relativePath": "posts/education/fsrd-uns-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/fsrd-uns-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "fsrd-uns-post-02.webp",
          "relativePath": "posts/education/fsrd-uns-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/fsrd-uns-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "fsrd-uns-story-01.webp",
          "relativePath": "posts/education/fsrd-uns-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/fsrd-uns-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "fsrd-uns-story-02.webp",
          "relativePath": "posts/education/fsrd-uns-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/fsrd-uns-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-073",
    "title": "Ruang Guru — Education Visual Reference",
    "brandId": "brand-ruang-guru",
    "brand": {
      "id": "brand-ruang-guru",
      "name": "Ruang Guru",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "RG",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/ruang-guru-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ruang.guru",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Ruang Guru",
      "handle": "@ruang.guru",
      "avatar": "/poc-bencma/logos/education/ruang-guru-logo.webp",
      "link": "https://bencma.com/brand/ruang-guru/posts"
    },
    "coverImage": "/poc-bencma/posts/education/ruang-guru-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/ruang-guru-post-01.webp",
      "/poc-bencma/posts/education/ruang-guru-post-02.webp",
      "/poc-bencma/posts/education/ruang-guru-story-01.webp",
      "/poc-bencma/posts/education/ruang-guru-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ruang-guru/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ruang-guru",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/ruang-guru-logo.webp",
      "logoRelativePath": "logos/education/ruang-guru-logo.webp",
      "postFile": "/poc-bencma/posts/education/ruang-guru-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ruang-guru-post-01.webp",
          "relativePath": "posts/education/ruang-guru-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/ruang-guru-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ruang-guru-post-02.webp",
          "relativePath": "posts/education/ruang-guru-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/ruang-guru-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "ruang-guru-story-01.webp",
          "relativePath": "posts/education/ruang-guru-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/ruang-guru-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "ruang-guru-story-02.webp",
          "relativePath": "posts/education/ruang-guru-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/ruang-guru-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-074",
    "title": "Rubrik Grafis — Education Visual Reference",
    "brandId": "brand-rubrik-grafis",
    "brand": {
      "id": "brand-rubrik-grafis",
      "name": "Rubrik Grafis",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "RG",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/rubrik-grafis-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "rubrik.grafis",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Rubrik Grafis",
      "handle": "@rubrik.grafis",
      "avatar": "/poc-bencma/logos/education/rubrik-grafis-logo.webp",
      "link": "https://bencma.com/brand/rubrik-grafis/posts"
    },
    "coverImage": "/poc-bencma/posts/education/rubrik-grafis-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/rubrik-grafis-post-01.webp",
      "/poc-bencma/posts/education/rubrik-grafis-post-02.webp",
      "/poc-bencma/posts/education/rubrik-grafis-story-01.webp",
      "/poc-bencma/posts/education/rubrik-grafis-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/rubrik-grafis/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "rubrik-grafis",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/rubrik-grafis-logo.webp",
      "logoRelativePath": "logos/education/rubrik-grafis-logo.webp",
      "postFile": "/poc-bencma/posts/education/rubrik-grafis-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "rubrik-grafis-post-01.webp",
          "relativePath": "posts/education/rubrik-grafis-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/rubrik-grafis-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "rubrik-grafis-post-02.webp",
          "relativePath": "posts/education/rubrik-grafis-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/rubrik-grafis-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "rubrik-grafis-story-01.webp",
          "relativePath": "posts/education/rubrik-grafis-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/rubrik-grafis-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "rubrik-grafis-story-02.webp",
          "relativePath": "posts/education/rubrik-grafis-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/rubrik-grafis-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-075",
    "title": "Kok Bisa? — Education Visual Reference",
    "brandId": "brand-kok-bisa",
    "brand": {
      "id": "brand-kok-bisa",
      "name": "Kok Bisa?",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "KB",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/kok-bisa-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "kok.bisa",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Kok Bisa?",
      "handle": "@kok.bisa",
      "avatar": "/poc-bencma/logos/education/kok-bisa-logo.webp",
      "link": "https://bencma.com/brand/kok-bisa/posts"
    },
    "coverImage": "/poc-bencma/posts/education/kok-bisa-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/kok-bisa-post-01.webp",
      "/poc-bencma/posts/education/kok-bisa-post-02.webp",
      "/poc-bencma/posts/education/kok-bisa-story-01.webp",
      "/poc-bencma/posts/education/kok-bisa-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/kok-bisa/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "kok-bisa",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/kok-bisa-logo.webp",
      "logoRelativePath": "logos/education/kok-bisa-logo.webp",
      "postFile": "/poc-bencma/posts/education/kok-bisa-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "kok-bisa-post-01.webp",
          "relativePath": "posts/education/kok-bisa-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/kok-bisa-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "kok-bisa-post-02.webp",
          "relativePath": "posts/education/kok-bisa-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/kok-bisa-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "kok-bisa-story-01.webp",
          "relativePath": "posts/education/kok-bisa-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/kok-bisa-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "kok-bisa-story-02.webp",
          "relativePath": "posts/education/kok-bisa-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/kok-bisa-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-076",
    "title": "Digital Talent Scholarship — Education Visual Reference",
    "brandId": "brand-digital-talent-scholarship",
    "brand": {
      "id": "brand-digital-talent-scholarship",
      "name": "Digital Talent Scholarship",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "DT",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/digital-talent-scholarship-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "digital.talent.scholarship",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Digital Talent Scholarship",
      "handle": "@digital.talent.scholarship",
      "avatar": "/poc-bencma/logos/education/digital-talent-scholarship-logo.webp",
      "link": "https://bencma.com/brand/digital-talent-scholarship/posts"
    },
    "coverImage": "/poc-bencma/posts/education/digital-talent-scholarship-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/digital-talent-scholarship-post-01.webp",
      "/poc-bencma/posts/education/digital-talent-scholarship-post-02.webp",
      "/poc-bencma/posts/education/digital-talent-scholarship-story-01.webp",
      "/poc-bencma/posts/education/digital-talent-scholarship-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/digital-talent-scholarship/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "digital-talent-scholarship",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/digital-talent-scholarship-logo.webp",
      "logoRelativePath": "logos/education/digital-talent-scholarship-logo.webp",
      "postFile": "/poc-bencma/posts/education/digital-talent-scholarship-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "digital-talent-scholarship-post-01.webp",
          "relativePath": "posts/education/digital-talent-scholarship-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/digital-talent-scholarship-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "digital-talent-scholarship-post-02.webp",
          "relativePath": "posts/education/digital-talent-scholarship-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/digital-talent-scholarship-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "digital-talent-scholarship-story-01.webp",
          "relativePath": "posts/education/digital-talent-scholarship-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/digital-talent-scholarship-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "digital-talent-scholarship-story-02.webp",
          "relativePath": "posts/education/digital-talent-scholarship-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/digital-talent-scholarship-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-077",
    "title": "Ioda Academy — Education Visual Reference",
    "brandId": "brand-ioda-academy",
    "brand": {
      "id": "brand-ioda-academy",
      "name": "Ioda Academy",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "IA",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/ioda-academy-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ioda.academy",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Ioda Academy",
      "handle": "@ioda.academy",
      "avatar": "/poc-bencma/logos/education/ioda-academy-logo.webp",
      "link": "https://bencma.com/brand/ioda-academy/posts"
    },
    "coverImage": "/poc-bencma/posts/education/ioda-academy-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/ioda-academy-post-01.webp",
      "/poc-bencma/posts/education/ioda-academy-post-02.webp",
      "/poc-bencma/posts/education/ioda-academy-story-01.webp",
      "/poc-bencma/posts/education/ioda-academy-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ioda-academy/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ioda-academy",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/ioda-academy-logo.webp",
      "logoRelativePath": "logos/education/ioda-academy-logo.webp",
      "postFile": "/poc-bencma/posts/education/ioda-academy-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ioda-academy-post-01.webp",
          "relativePath": "posts/education/ioda-academy-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/ioda-academy-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ioda-academy-post-02.webp",
          "relativePath": "posts/education/ioda-academy-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/ioda-academy-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "ioda-academy-story-01.webp",
          "relativePath": "posts/education/ioda-academy-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/ioda-academy-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "ioda-academy-story-02.webp",
          "relativePath": "posts/education/ioda-academy-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/ioda-academy-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-078",
    "title": "Sepuluh Nopember Institute of Technology (ITS) — Education Visual Reference",
    "brandId": "brand-its-surabaya",
    "brand": {
      "id": "brand-its-surabaya",
      "name": "Sepuluh Nopember Institute of Technology (ITS)",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "SN",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/its-surabaya-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "its.surabaya",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Sepuluh Nopember Institute of Technology (ITS)",
      "handle": "@its.surabaya",
      "avatar": "/poc-bencma/logos/education/its-surabaya-logo.webp",
      "link": "https://bencma.com/brand/sepuluh-nopember-institute-of-technology/posts"
    },
    "coverImage": "/poc-bencma/posts/education/its-surabaya-post-01.jpg",
    "images": [
      "/poc-bencma/posts/education/its-surabaya-post-01.jpg",
      "/poc-bencma/posts/education/its-surabaya-post-02.jpg",
      "/poc-bencma/posts/education/its-surabaya-story-01.webp",
      "/poc-bencma/posts/education/its-surabaya-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/sepuluh-nopember-institute-of-technology/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "sepuluh-nopember-institute-of-technology",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/its-surabaya-logo.webp",
      "logoRelativePath": "logos/education/its-surabaya-logo.webp",
      "postFile": "/poc-bencma/posts/education/its-surabaya-post-01.jpg",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "its-surabaya-post-01.jpg",
          "relativePath": "posts/education/its-surabaya-post-01.jpg",
          "publicUrl": "/poc-bencma/posts/education/its-surabaya-post-01.jpg"
        },
        {
          "kind": "post",
          "filename": "its-surabaya-post-02.jpg",
          "relativePath": "posts/education/its-surabaya-post-02.jpg",
          "publicUrl": "/poc-bencma/posts/education/its-surabaya-post-02.jpg"
        },
        {
          "kind": "story",
          "filename": "its-surabaya-story-01.webp",
          "relativePath": "posts/education/its-surabaya-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/its-surabaya-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "its-surabaya-story-02.webp",
          "relativePath": "posts/education/its-surabaya-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/its-surabaya-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-079",
    "title": "Telkom University — Education Visual Reference",
    "brandId": "brand-telkom-university",
    "brand": {
      "id": "brand-telkom-university",
      "name": "Telkom University",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "TU",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/telkom-university-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "telkom.university",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Telkom University",
      "handle": "@telkom.university",
      "avatar": "/poc-bencma/logos/education/telkom-university-logo.webp",
      "link": "https://bencma.com/brand/telkom-university/posts"
    },
    "coverImage": "/poc-bencma/posts/education/telkom-university-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/telkom-university-post-01.webp",
      "/poc-bencma/posts/education/telkom-university-post-02.webp",
      "/poc-bencma/posts/education/telkom-university-story-01.webp",
      "/poc-bencma/posts/education/telkom-university-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/telkom-university/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "telkom-university",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/telkom-university-logo.webp",
      "logoRelativePath": "logos/education/telkom-university-logo.webp",
      "postFile": "/poc-bencma/posts/education/telkom-university-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "telkom-university-post-01.webp",
          "relativePath": "posts/education/telkom-university-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/telkom-university-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "telkom-university-post-02.webp",
          "relativePath": "posts/education/telkom-university-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/telkom-university-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "telkom-university-story-01.webp",
          "relativePath": "posts/education/telkom-university-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/telkom-university-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "telkom-university-story-02.webp",
          "relativePath": "posts/education/telkom-university-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/telkom-university-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-080",
    "title": "Royal University — Education Visual Reference",
    "brandId": "brand-royal-university",
    "brand": {
      "id": "brand-royal-university",
      "name": "Royal University",
      "description": "Curated Education brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Education",
      "logoText": "RU",
      "logoBg": "#2563EB",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/education/royal-university-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "royal.university",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Royal University",
      "handle": "@royal.university",
      "avatar": "/poc-bencma/logos/education/royal-university-logo.webp",
      "link": "https://bencma.com/brand/royal-university/posts"
    },
    "coverImage": "/poc-bencma/posts/education/royal-university-post-01.webp",
    "images": [
      "/poc-bencma/posts/education/royal-university-post-01.webp",
      "/poc-bencma/posts/education/royal-university-post-02.webp",
      "/poc-bencma/posts/education/royal-university-story-01.webp",
      "/poc-bencma/posts/education/royal-university-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/royal-university/posts",
    "industry": "Education",
    "category": "Education",
    "style": [
      "Educational",
      "Infographic",
      "Typography"
    ],
    "colors": [
      "#2563EB",
      "#FACC15",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "royal-university",
      "categorySlug": "education",
      "logoFile": "/poc-bencma/logos/education/royal-university-logo.webp",
      "logoRelativePath": "logos/education/royal-university-logo.webp",
      "postFile": "/poc-bencma/posts/education/royal-university-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "royal-university-post-01.webp",
          "relativePath": "posts/education/royal-university-post-01.webp",
          "publicUrl": "/poc-bencma/posts/education/royal-university-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "royal-university-post-02.webp",
          "relativePath": "posts/education/royal-university-post-02.webp",
          "publicUrl": "/poc-bencma/posts/education/royal-university-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "royal-university-story-01.webp",
          "relativePath": "posts/education/royal-university-story-01.webp",
          "publicUrl": "/poc-bencma/posts/education/royal-university-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "royal-university-story-02.webp",
          "relativePath": "posts/education/royal-university-story-02.webp",
          "publicUrl": "/poc-bencma/posts/education/royal-university-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-081",
    "title": "AYS — Organisation Visual Reference",
    "brandId": "brand-ays",
    "brand": {
      "id": "brand-ays",
      "name": "AYS",
      "description": "Curated Organisation brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Organisation",
      "logoText": "A",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/organisation/ays-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "ays",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "AYS",
      "handle": "@ays",
      "avatar": "/poc-bencma/logos/organisation/ays-logo.webp",
      "link": "https://bencma.com/brand/ays/posts"
    },
    "coverImage": "/poc-bencma/posts/organisation/ays-post-01.webp",
    "images": [
      "/poc-bencma/posts/organisation/ays-post-01.webp",
      "/poc-bencma/posts/organisation/ays-post-02.webp",
      "/poc-bencma/posts/organisation/ays-post-03.webp",
      "/poc-bencma/posts/organisation/ays-post-04.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/ays/posts",
    "industry": "Organisation",
    "category": "Organisation",
    "style": [
      "Community",
      "Editorial",
      "Announcement"
    ],
    "colors": [
      "#0F172A",
      "#38BDF8",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": true,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "ays",
      "categorySlug": "organisation",
      "logoFile": "/poc-bencma/logos/organisation/ays-logo.webp",
      "logoRelativePath": "logos/organisation/ays-logo.webp",
      "postFile": "/poc-bencma/posts/organisation/ays-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "ays-post-01.webp",
          "relativePath": "posts/organisation/ays-post-01.webp",
          "publicUrl": "/poc-bencma/posts/organisation/ays-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "ays-post-02.webp",
          "relativePath": "posts/organisation/ays-post-02.webp",
          "publicUrl": "/poc-bencma/posts/organisation/ays-post-02.webp"
        },
        {
          "kind": "post",
          "filename": "ays-post-03.webp",
          "relativePath": "posts/organisation/ays-post-03.webp",
          "publicUrl": "/poc-bencma/posts/organisation/ays-post-03.webp"
        },
        {
          "kind": "post",
          "filename": "ays-post-04.webp",
          "relativePath": "posts/organisation/ays-post-04.webp",
          "publicUrl": "/poc-bencma/posts/organisation/ays-post-04.webp"
        }
      ],
      "bencmaProOnly": false
    }
  },
  {
    "id": "poc-082",
    "title": "IMM Al-Farabi Faculty of Social & Political Sciences – Muhammadiyah University of Jember — Organisation Visual Reference",
    "brandId": "brand-imm-al-farabi",
    "brand": {
      "id": "brand-imm-al-farabi",
      "name": "IMM Al-Farabi Faculty of Social & Political Sciences – Muhammadiyah University of Jember",
      "description": "Curated Organisation brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Organisation",
      "logoText": "IA",
      "logoBg": "#0F172A",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/organisation/imm-al-farabi-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "imm.al.farabi",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "IMM Al-Farabi Faculty of Social & Political Sciences – Muhammadiyah University of Jember",
      "handle": "@imm.al.farabi",
      "avatar": "/poc-bencma/logos/organisation/imm-al-farabi-logo.webp",
      "link": "https://bencma.com/brand/imm-al-farabi/posts"
    },
    "coverImage": "/poc-bencma/posts/organisation/imm-al-farabi-post-01.webp",
    "images": [
      "/poc-bencma/posts/organisation/imm-al-farabi-post-01.webp",
      "/poc-bencma/posts/organisation/imm-al-farabi-post-02.webp",
      "/poc-bencma/posts/organisation/imm-al-farabi-story-01.webp",
      "/poc-bencma/posts/organisation/imm-al-farabi-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/imm-al-farabi/posts",
    "industry": "Organisation",
    "category": "Organisation",
    "style": [
      "Community",
      "Editorial",
      "Announcement"
    ],
    "colors": [
      "#0F172A",
      "#38BDF8",
      "#FFFFFF"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "imm-al-farabi",
      "categorySlug": "organisation",
      "logoFile": "/poc-bencma/logos/organisation/imm-al-farabi-logo.webp",
      "logoRelativePath": "logos/organisation/imm-al-farabi-logo.webp",
      "postFile": "/poc-bencma/posts/organisation/imm-al-farabi-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "imm-al-farabi-post-01.webp",
          "relativePath": "posts/organisation/imm-al-farabi-post-01.webp",
          "publicUrl": "/poc-bencma/posts/organisation/imm-al-farabi-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "imm-al-farabi-post-02.webp",
          "relativePath": "posts/organisation/imm-al-farabi-post-02.webp",
          "publicUrl": "/poc-bencma/posts/organisation/imm-al-farabi-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "imm-al-farabi-story-01.webp",
          "relativePath": "posts/organisation/imm-al-farabi-story-01.webp",
          "publicUrl": "/poc-bencma/posts/organisation/imm-al-farabi-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "imm-al-farabi-story-02.webp",
          "relativePath": "posts/organisation/imm-al-farabi-story-02.webp",
          "publicUrl": "/poc-bencma/posts/organisation/imm-al-farabi-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-083",
    "title": "Team Liquid — Esport Visual Reference",
    "brandId": "brand-team-liquid",
    "brand": {
      "id": "brand-team-liquid",
      "name": "Team Liquid",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "TL",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/team-liquid-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "team.liquid",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Team Liquid",
      "handle": "@team.liquid",
      "avatar": "/poc-bencma/logos/esport/team-liquid-logo.webp",
      "link": "https://bencma.com/brand/team-liquid/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/team-liquid-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/team-liquid-post-01.webp",
      "/poc-bencma/posts/esport/team-liquid-post-02.webp",
      "/poc-bencma/posts/esport/team-liquid-story-01.webp",
      "/poc-bencma/posts/esport/team-liquid-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/team-liquid/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "team-liquid",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/team-liquid-logo.webp",
      "logoRelativePath": "logos/esport/team-liquid-logo.webp",
      "postFile": "/poc-bencma/posts/esport/team-liquid-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "team-liquid-post-01.webp",
          "relativePath": "posts/esport/team-liquid-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/team-liquid-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "team-liquid-post-02.webp",
          "relativePath": "posts/esport/team-liquid-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/team-liquid-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "team-liquid-story-01.webp",
          "relativePath": "posts/esport/team-liquid-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/team-liquid-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "team-liquid-story-02.webp",
          "relativePath": "posts/esport/team-liquid-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/team-liquid-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-084",
    "title": "G2 Esports — Esport Visual Reference",
    "brandId": "brand-g2-esports",
    "brand": {
      "id": "brand-g2-esports",
      "name": "G2 Esports",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "GE",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/g2-esports-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "g2.esports",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "G2 Esports",
      "handle": "@g2.esports",
      "avatar": "/poc-bencma/logos/esport/g2-esports-logo.webp",
      "link": "https://bencma.com/brand/g2-esports/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/g2-esports-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/g2-esports-post-01.webp",
      "/poc-bencma/posts/esport/g2-esports-post-02.webp",
      "/poc-bencma/posts/esport/g2-esports-story-01.webp",
      "/poc-bencma/posts/esport/g2-esports-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/g2-esports/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "g2-esports",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/g2-esports-logo.webp",
      "logoRelativePath": "logos/esport/g2-esports-logo.webp",
      "postFile": "/poc-bencma/posts/esport/g2-esports-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "g2-esports-post-01.webp",
          "relativePath": "posts/esport/g2-esports-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/g2-esports-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "g2-esports-post-02.webp",
          "relativePath": "posts/esport/g2-esports-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/g2-esports-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "g2-esports-story-01.webp",
          "relativePath": "posts/esport/g2-esports-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/g2-esports-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "g2-esports-story-02.webp",
          "relativePath": "posts/esport/g2-esports-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/g2-esports-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-085",
    "title": "BOOM Esports — Esport Visual Reference",
    "brandId": "brand-boom-esports",
    "brand": {
      "id": "brand-boom-esports",
      "name": "BOOM Esports",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "BE",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/boom-esports-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "boom.esports",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "BOOM Esports",
      "handle": "@boom.esports",
      "avatar": "/poc-bencma/logos/esport/boom-esports-logo.webp",
      "link": "https://bencma.com/brand/boom-esports/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/boom-esports-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/boom-esports-post-01.webp",
      "/poc-bencma/posts/esport/boom-esports-post-02.webp",
      "/poc-bencma/posts/esport/boom-esports-story-01.webp",
      "/poc-bencma/posts/esport/boom-esports-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/boom-esports/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "boom-esports",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/boom-esports-logo.webp",
      "logoRelativePath": "logos/esport/boom-esports-logo.webp",
      "postFile": "/poc-bencma/posts/esport/boom-esports-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "boom-esports-post-01.webp",
          "relativePath": "posts/esport/boom-esports-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/boom-esports-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "boom-esports-post-02.webp",
          "relativePath": "posts/esport/boom-esports-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/boom-esports-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "boom-esports-story-01.webp",
          "relativePath": "posts/esport/boom-esports-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/boom-esports-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "boom-esports-story-02.webp",
          "relativePath": "posts/esport/boom-esports-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/boom-esports-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-086",
    "title": "Alter Ego eSports — Esport Visual Reference",
    "brandId": "brand-alter-ego-esports",
    "brand": {
      "id": "brand-alter-ego-esports",
      "name": "Alter Ego eSports",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "AE",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/alter-ego-esports-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "alter.ego.esports",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Alter Ego eSports",
      "handle": "@alter.ego.esports",
      "avatar": "/poc-bencma/logos/esport/alter-ego-esports-logo.webp",
      "link": "https://bencma.com/brand/alter-ego-esports/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/alter-ego-esports-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/alter-ego-esports-post-01.webp",
      "/poc-bencma/posts/esport/alter-ego-esports-post-02.webp",
      "/poc-bencma/posts/esport/alter-ego-esports-story-01.webp",
      "/poc-bencma/posts/esport/alter-ego-esports-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/alter-ego-esports/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "alter-ego-esports",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/alter-ego-esports-logo.webp",
      "logoRelativePath": "logos/esport/alter-ego-esports-logo.webp",
      "postFile": "/poc-bencma/posts/esport/alter-ego-esports-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "alter-ego-esports-post-01.webp",
          "relativePath": "posts/esport/alter-ego-esports-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/alter-ego-esports-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "alter-ego-esports-post-02.webp",
          "relativePath": "posts/esport/alter-ego-esports-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/alter-ego-esports-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "alter-ego-esports-story-01.webp",
          "relativePath": "posts/esport/alter-ego-esports-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/alter-ego-esports-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "alter-ego-esports-story-02.webp",
          "relativePath": "posts/esport/alter-ego-esports-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/alter-ego-esports-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-087",
    "title": "Bigetron — Esport Visual Reference",
    "brandId": "brand-bigetron",
    "brand": {
      "id": "brand-bigetron",
      "name": "Bigetron",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "B",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/bigetron-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "bigetron",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Bigetron",
      "handle": "@bigetron",
      "avatar": "/poc-bencma/logos/esport/bigetron-logo.webp",
      "link": "https://bencma.com/brand/bigetron/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/bigetron-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/bigetron-post-01.webp",
      "/poc-bencma/posts/esport/bigetron-post-02.webp",
      "/poc-bencma/posts/esport/bigetron-story-01.webp",
      "/poc-bencma/posts/esport/bigetron-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/bigetron/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "bigetron",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/bigetron-logo.webp",
      "logoRelativePath": "logos/esport/bigetron-logo.webp",
      "postFile": "/poc-bencma/posts/esport/bigetron-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "bigetron-post-01.webp",
          "relativePath": "posts/esport/bigetron-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/bigetron-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "bigetron-post-02.webp",
          "relativePath": "posts/esport/bigetron-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/bigetron-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "bigetron-story-01.webp",
          "relativePath": "posts/esport/bigetron-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/bigetron-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "bigetron-story-02.webp",
          "relativePath": "posts/esport/bigetron-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/bigetron-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-088",
    "title": "ONIC Esports — Esport Visual Reference",
    "brandId": "brand-onic-esports",
    "brand": {
      "id": "brand-onic-esports",
      "name": "ONIC Esports",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "OE",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/onic-esports-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "onic.esports",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "ONIC Esports",
      "handle": "@onic.esports",
      "avatar": "/poc-bencma/logos/esport/onic-esports-logo.webp",
      "link": "https://bencma.com/brand/onic-esports/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/onic-esports-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/onic-esports-post-01.webp",
      "/poc-bencma/posts/esport/onic-esports-post-02.webp",
      "/poc-bencma/posts/esport/onic-esports-story-01.webp",
      "/poc-bencma/posts/esport/onic-esports-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/onic-esports/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "onic-esports",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/onic-esports-logo.webp",
      "logoRelativePath": "logos/esport/onic-esports-logo.webp",
      "postFile": "/poc-bencma/posts/esport/onic-esports-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "onic-esports-post-01.webp",
          "relativePath": "posts/esport/onic-esports-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/onic-esports-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "onic-esports-post-02.webp",
          "relativePath": "posts/esport/onic-esports-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/onic-esports-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "onic-esports-story-01.webp",
          "relativePath": "posts/esport/onic-esports-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/onic-esports-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "onic-esports-story-02.webp",
          "relativePath": "posts/esport/onic-esports-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/onic-esports-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-089",
    "title": "Rex Regum Qeon (RRQ) — Esport Visual Reference",
    "brandId": "brand-rex-regum-qeon",
    "brand": {
      "id": "brand-rex-regum-qeon",
      "name": "Rex Regum Qeon (RRQ)",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "RR",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/rex-regum-qeon-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "rex.regum.qeon",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Rex Regum Qeon (RRQ)",
      "handle": "@rex.regum.qeon",
      "avatar": "/poc-bencma/logos/esport/rex-regum-qeon-logo.webp",
      "link": "https://bencma.com/brand/rex-regum-qeon/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/rex-regum-qeon-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/rex-regum-qeon-post-01.webp",
      "/poc-bencma/posts/esport/rex-regum-qeon-post-02.webp",
      "/poc-bencma/posts/esport/rex-regum-qeon-story-01.webp",
      "/poc-bencma/posts/esport/rex-regum-qeon-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/rex-regum-qeon/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "rex-regum-qeon",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/rex-regum-qeon-logo.webp",
      "logoRelativePath": "logos/esport/rex-regum-qeon-logo.webp",
      "postFile": "/poc-bencma/posts/esport/rex-regum-qeon-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "rex-regum-qeon-post-01.webp",
          "relativePath": "posts/esport/rex-regum-qeon-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/rex-regum-qeon-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "rex-regum-qeon-post-02.webp",
          "relativePath": "posts/esport/rex-regum-qeon-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/rex-regum-qeon-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "rex-regum-qeon-story-01.webp",
          "relativePath": "posts/esport/rex-regum-qeon-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/rex-regum-qeon-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "rex-regum-qeon-story-02.webp",
          "relativePath": "posts/esport/rex-regum-qeon-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/rex-regum-qeon-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-090",
    "title": "EVOS Esports — Esport Visual Reference",
    "brandId": "brand-evos-esports",
    "brand": {
      "id": "brand-evos-esports",
      "name": "EVOS Esports",
      "description": "Curated Esport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Esport",
      "logoText": "EE",
      "logoBg": "#09090B",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/esport/evos-esports-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "evos.esports",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "EVOS Esports",
      "handle": "@evos.esports",
      "avatar": "/poc-bencma/logos/esport/evos-esports-logo.webp",
      "link": "https://bencma.com/brand/evos-esports/posts"
    },
    "coverImage": "/poc-bencma/posts/esport/evos-esports-post-01.webp",
    "images": [
      "/poc-bencma/posts/esport/evos-esports-post-01.webp",
      "/poc-bencma/posts/esport/evos-esports-post-02.webp",
      "/poc-bencma/posts/esport/evos-esports-story-01.webp",
      "/poc-bencma/posts/esport/evos-esports-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/evos-esports/posts",
    "industry": "Esport",
    "category": "Esport",
    "style": [
      "Dark Mode",
      "Dynamic",
      "Sports Graphics"
    ],
    "colors": [
      "#09090B",
      "#EF4444",
      "#F4F4F5"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "evos-esports",
      "categorySlug": "esport",
      "logoFile": "/poc-bencma/logos/esport/evos-esports-logo.webp",
      "logoRelativePath": "logos/esport/evos-esports-logo.webp",
      "postFile": "/poc-bencma/posts/esport/evos-esports-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "evos-esports-post-01.webp",
          "relativePath": "posts/esport/evos-esports-post-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/evos-esports-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "evos-esports-post-02.webp",
          "relativePath": "posts/esport/evos-esports-post-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/evos-esports-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "evos-esports-story-01.webp",
          "relativePath": "posts/esport/evos-esports-story-01.webp",
          "publicUrl": "/poc-bencma/posts/esport/evos-esports-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "evos-esports-story-02.webp",
          "relativePath": "posts/esport/evos-esports-story-02.webp",
          "publicUrl": "/poc-bencma/posts/esport/evos-esports-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-091",
    "title": "Persija — Sport Visual Reference",
    "brandId": "brand-persija",
    "brand": {
      "id": "brand-persija",
      "name": "Persija",
      "description": "Curated Sport brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Sport",
      "logoText": "P",
      "logoBg": "#EA580C",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/sport/persija-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "persija",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Persija",
      "handle": "@persija",
      "avatar": "/poc-bencma/logos/sport/persija-logo.webp",
      "link": "https://bencma.com/brand/persija/posts"
    },
    "coverImage": "/poc-bencma/posts/sport/persija-post-01.webp",
    "images": [
      "/poc-bencma/posts/sport/persija-post-01.webp",
      "/poc-bencma/posts/sport/persija-post-02.webp",
      "/poc-bencma/posts/sport/persija-story-01.webp",
      "/poc-bencma/posts/sport/persija-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/persija/posts",
    "industry": "Sport",
    "category": "Sport",
    "style": [
      "Sports Graphics",
      "Bold Color",
      "Action"
    ],
    "colors": [
      "#EA580C",
      "#DC2626",
      "#111827"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "persija",
      "categorySlug": "sport",
      "logoFile": "/poc-bencma/logos/sport/persija-logo.webp",
      "logoRelativePath": "logos/sport/persija-logo.webp",
      "postFile": "/poc-bencma/posts/sport/persija-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "persija-post-01.webp",
          "relativePath": "posts/sport/persija-post-01.webp",
          "publicUrl": "/poc-bencma/posts/sport/persija-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "persija-post-02.webp",
          "relativePath": "posts/sport/persija-post-02.webp",
          "publicUrl": "/poc-bencma/posts/sport/persija-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "persija-story-01.webp",
          "relativePath": "posts/sport/persija-story-01.webp",
          "publicUrl": "/poc-bencma/posts/sport/persija-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "persija-story-02.webp",
          "relativePath": "posts/sport/persija-story-02.webp",
          "publicUrl": "/poc-bencma/posts/sport/persija-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  },
  {
    "id": "poc-092",
    "title": "Green SM — Transportation Visual Reference",
    "brandId": "brand-green-sm",
    "brand": {
      "id": "brand-green-sm",
      "name": "Green SM",
      "description": "Curated Transportation brand showcasing Instagram visual design, campaign posts, and social identity references.",
      "category": "Transportation",
      "logoText": "GS",
      "logoBg": "#00B8A9",
      "logoTextColor": "#FFFFFF",
      "logoUrl": "/poc-bencma/logos/transportation/green-sm-logo.webp",
      "status": "Disetujui",
      "instagramAccount": {
        "username": "green.sm",
        "connectedAt": "2026-12-17T08:00:00Z",
        "autoResyncEnabled": true,
        "lastSyncAt": "2026-12-17T09:30:00Z"
      },
      "createdAt": "2026-12-17T08:00:00Z",
      "updatedAt": "2026-12-17T09:30:00Z"
    },
    "creator": {
      "name": "Green SM",
      "handle": "@green.sm",
      "avatar": "/poc-bencma/logos/transportation/green-sm-logo.webp",
      "link": "https://bencma.com/brand/green-sm/posts"
    },
    "coverImage": "/poc-bencma/posts/transportation/green-sm-post-01.webp",
    "images": [
      "/poc-bencma/posts/transportation/green-sm-post-01.webp",
      "/poc-bencma/posts/transportation/green-sm-post-02.webp",
      "/poc-bencma/posts/transportation/green-sm-story-01.webp",
      "/poc-bencma/posts/transportation/green-sm-story-02.webp"
    ],
    "format": "Single Post",
    "contentType": "Grid",
    "source": "Sync Instagram",
    "sourceUrl": "https://bencma.com/brand/green-sm/posts",
    "industry": "Transportation",
    "category": "Transportation",
    "style": [
      "Clean",
      "Modern",
      "Brand Campaign"
    ],
    "colors": [
      "#00B8A9",
      "#FFFFFF",
      "#0F172A"
    ],
    "status": "Disetujui",
    "isNew": false,
    "slideCount": 4,
    "createdAt": "2026-12-17T09:30:00Z",
    "pocMeta": {
      "bencmaSlug": "green-sm",
      "categorySlug": "transportation",
      "logoFile": "/poc-bencma/logos/transportation/green-sm-logo.webp",
      "logoRelativePath": "logos/transportation/green-sm-logo.webp",
      "postFile": "/poc-bencma/posts/transportation/green-sm-post-01.webp",
      "mediaFiles": [
        {
          "kind": "post",
          "filename": "green-sm-post-01.webp",
          "relativePath": "posts/transportation/green-sm-post-01.webp",
          "publicUrl": "/poc-bencma/posts/transportation/green-sm-post-01.webp"
        },
        {
          "kind": "post",
          "filename": "green-sm-post-02.webp",
          "relativePath": "posts/transportation/green-sm-post-02.webp",
          "publicUrl": "/poc-bencma/posts/transportation/green-sm-post-02.webp"
        },
        {
          "kind": "story",
          "filename": "green-sm-story-01.webp",
          "relativePath": "posts/transportation/green-sm-story-01.webp",
          "publicUrl": "/poc-bencma/posts/transportation/green-sm-story-01.webp"
        },
        {
          "kind": "story",
          "filename": "green-sm-story-02.webp",
          "relativePath": "posts/transportation/green-sm-story-02.webp",
          "publicUrl": "/poc-bencma/posts/transportation/green-sm-story-02.webp"
        }
      ],
      "bencmaProOnly": true
    }
  }
] as BencmaPocItem[];
