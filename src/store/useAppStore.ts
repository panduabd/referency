import { create } from 'zustand';
import { 
  ReferenceItem, 
  Collection, 
  FeedSlot, 
  UserProfile, 
  AdminUser, 
  ManagedUser,
  ActivityLog,
  Brand,
  BrandStatus,
  ReferenceItemStatus,
  UserRole, 
  AdminRole, 
  ReferenceFormat, 
  ReferenceIndustry, 
  ToastMessage 
} from '../types';
import { initialReferences, initialCollections, defaultUserProfile } from '../lib/mockData';
import { 
  initialBrandsList, 
  initialAdminUsersList, 
  initialManagedUsersList, 
  initialActivityLogs,
  initialCategoriesList,
  initialAdminReferencesList,
  generateMockInstagramPosts
} from '../lib/adminMockData';

const safeGetStorage = <T>(key: string, fallback: T): T => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

const safeSetStorage = <T>(key: string, val: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error('Failed to set localStorage', e);
  }
};

interface AppState {
  // ==========================================
  // SISI USER APP (TIDAK ADA KAITANNYA DENGAN ADMIN INTERNAL)
  // ==========================================
  userRole: UserRole;
  userProfile: UserProfile;
  setUserRole: (role: UserRole) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  loginAsUser: () => void;
  logoutUser: () => void;

  // References Data Publik (Status selalu 'approved')
  references: ReferenceItem[];
  updateReferenceStatus: (id: string, status: 'approved' | 'pending' | 'rejected') => void;
  toggleFeatured: (id: string) => void;
  updateReferenceTags: (id: string, tags: string[]) => void;

  // Collections Publik
  collections: Collection[];
  createCollection: (title: string, description?: string, isPrivate?: boolean) => { success: boolean; error?: string };
  updateCollection: (id: string, updates: { title?: string; description?: string; isPrivate?: boolean }) => { success: boolean; error?: string };
  deleteCollection: (id: string) => { success: boolean; error?: string };
  toggleSaveBrand: (brandRefId: string) => boolean;
  toggleSaveReference: (referenceId: string) => boolean;
  isBrandSaved: (brandRefId: string) => boolean;
  isReferenceSaved: (referenceId: string) => boolean;
  toggleBookmark: (referenceId: string) => boolean;
  toggleReferenceInCollection: (collectionId: string, referenceId: string) => void;
  removeReferenceFromCollection: (collectionId: string, referenceId: string) => void;
  removeReferenceFromAllCollections: (referenceId: string) => void;
  isBookmarked: (referenceId: string) => boolean;

  // 3x4 Feed Preview Publik
  previewSlots: FeedSlot[];
  previewAspectRatio: '1:1' | '4:5';
  setPreviewAspectRatio: (ratio: '1:1' | '4:5') => void;
  setSlotMedia: (index: number, mediaId: string, objectUrl: string) => void;
  swapSlots: (sourceIndex: number, targetIndex: number) => void;
  deleteSlotMedia: (index: number) => void;
  clearAllSlots: () => void;

  // Search & Filters Publik
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedFormats: ReferenceFormat[];
  toggleFormatFilter: (format: ReferenceFormat) => void;
  selectedIndustries: ReferenceIndustry[];
  toggleIndustryFilter: (industry: ReferenceIndustry) => void;
  selectedStyles: string[];
  toggleStyleFilter: (style: string) => void;
  selectedColors: string[];
  toggleColorFilter: (color: string) => void;
  resetFilters: () => void;

  // ==========================================
  // SISI ADMIN INTERNAL (TERPISAH TOTAL DARI USER APP)
  // ==========================================
  adminSession: AdminUser | null;
  loginAdmin: (role: AdminRole, user?: AdminUser) => void;
  switchAdminRole: (role: AdminRole) => void;
  logoutAdmin: () => void;

  // Admin Categories
  adminCategories: string[];
  addAdminCategory: (category: string) => void;

  // Admin Brands Management
  adminBrands: Brand[];
  addBrand: (brandData: Omit<Brand, 'id' | 'createdAt' | 'updatedAt'>, submitForReview?: boolean) => Brand;
  updateBrand: (id: string, updates: Partial<Brand>) => void;
  submitBrandForReview: (id: string) => void;
  reviewBrand: (id: string, decision: 'Disetujui' | 'Ditolak', reviewNote?: string) => void;
  connectInstagramAccount: (brandId: string, username: string, autoResync: boolean) => ReferenceItem[];
  updateBrandResyncSetting: (brandId: string, autoResync: boolean) => void;
  simulateBrandResync: (brandId: string) => number;

  // Admin Internal References (Sync Curation, Manual Add, Review Queue)
  adminReferences: ReferenceItem[];
  addManualReference: (refData: {
    brandId: string;
    title: string;
    contentType: 'Grid' | 'Vertical';
    image: string;
    sourceUrl?: string;
    submitForReview?: boolean;
    format?: ReferenceFormat;
    styles?: string[];
    silent?: boolean;
  }) => ReferenceItem;
  batchSubmitSyncItems: (referenceIds: string[]) => void;
  submitScrapedReferences: (brandId: string, items: ReferenceItem[], handle?: string) => void;
  reviewReference: (id: string, decision: 'Disetujui' | 'Ditolak', reviewNote?: string) => void;
  batchReviewReferences: (ids: string[], decision: 'Disetujui' | 'Ditolak', reviewNote?: string) => void;

  // Admin Team Management
  adminTeam: AdminUser[];
  addAdminUser: (userData: Omit<AdminUser, 'id' | 'createdAt'>) => void;
  updateAdminUser: (id: string, updates: Partial<AdminUser>) => void;
  toggleAdminStatus: (id: string) => void;

  // Admin Managed Users
  adminManagedUsers: ManagedUser[];
  toggleUserStatus: (id: string) => void;

  // Admin Activity Logs
  adminActivityLogs: ActivityLog[];
  logActivity: (action: string, targetTitle: string, targetType: ActivityLog['targetType'], note?: string) => void;

  // Reset Prototype Data Internal
  resetDemoData: () => void;

  // UI States & Toasts
  isAuthModalOpen: boolean;
  authModalReason?: string;
  openAuthModal: (reason?: string) => void;
  closeAuthModal: () => void;
  activeDetailReferenceId: string | null;
  openDetailModal: (refId: string) => void;
  closeDetailModal: () => void;
  saveToCollectionRefId: string | null;
  openSaveToCollectionModal: (refId: string) => void;
  closeSaveToCollectionModal: () => void;

  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => string;
  removeToast: (id: string) => void;

  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

let lastToastSignature = '';
let lastToastTime = 0;

export const useAppStore = create<AppState>((set, get) => ({
  // ==========================================
  // 1. SISI USER APP (Murni & Independen)
  // ==========================================
  userRole: (localStorage.getItem('referency_role') as UserRole) || 'Guest',
  userProfile: defaultUserProfile,

  setUserRole: (role: UserRole) => {
    localStorage.setItem('referency_role', role);
    set({ userRole: role });
  },

  updateUserProfile: (profileUpdates) => {
    set((state) => ({
      userProfile: { ...state.userProfile, ...profileUpdates }
    }));
  },

  loginAsUser: () => {
    localStorage.setItem('referency_role', 'User');
    set({ userRole: 'User', isAuthModalOpen: false });
    get().addToast({
      title: 'Welcome back!',
      description: 'You are now signed in with full access to all references and collections.',
      type: 'success'
    });
  },

  logoutUser: () => {
    localStorage.setItem('referency_role', 'Guest');
    set({ userRole: 'Guest' });
    get().addToast({
      title: 'Signed out',
      description: 'You are now browsing as guest.',
      type: 'info'
    });
  },

  // DATA REFERENSI SISI USER:
  // Selalu menggunakan initialReferences murni dari mockData (status: 'approved')
  // Tidak pernah di-overwrite oleh data admin internal
  references: initialReferences,

  updateReferenceStatus: (id, status) => {
    set((state) => ({
      references: state.references.map((ref) =>
        ref.id === id ? { ...ref, status } : ref
      )
    }));
  },

  toggleFeatured: (id) => {
    set((state) => ({
      references: state.references.map((ref) =>
        ref.id === id ? { ...ref, isFeatured: !ref.isFeatured } : ref
      )
    }));
  },

  updateReferenceTags: (id, tags) => {
    set((state) => ({
      references: state.references.map((ref) =>
        ref.id === id ? { ...ref, style: tags } : ref
      )
    }));
  },

  // Collections Sisi User
  collections: initialCollections,

  createCollection: (title, description = '', isPrivate = false) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return { success: false, error: 'Collection title is required' };
    }
    if (trimmedTitle.length > 50) {
      return { success: false, error: 'Collection title cannot exceed 50 characters' };
    }
    const currentCols = get().collections;
    const isDuplicate = currentCols.some(
      (c) => c.title.toLowerCase() === trimmedTitle.toLowerCase()
    );
    if (isDuplicate) {
      return { success: false, error: 'A collection with this name already exists' };
    }

    const newCol: Collection = {
      id: `col-${Date.now()}`,
      title: trimmedTitle,
      description,
      isDefault: false,
      isPrivate,
      referenceIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    set((state) => ({
      collections: [...state.collections, newCol]
    }));

    get().addToast({
      title: 'Collection created',
      description: `"${trimmedTitle}" is ready.`,
      type: 'success'
    });

    return { success: true };
  },

  updateCollection: (id, updates) => {
    const currentCols = get().collections;
    const target = currentCols.find((c) => c.id === id);
    if (!target) return { success: false, error: 'Collection not found' };
    if (target.isDefault && updates.title && updates.title !== target.title) {
      return { success: false, error: 'Cannot rename the default collection' };
    }

    if (updates.title !== undefined) {
      const trimmed = updates.title.trim();
      if (!trimmed) return { success: false, error: 'Collection title is required' };
      if (trimmed.length > 50) return { success: false, error: 'Title cannot exceed 50 characters' };
      const duplicate = currentCols.some(
        (c) => c.id !== id && c.title.toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) return { success: false, error: 'A collection with this name already exists' };
    }

    set((state) => ({
      collections: state.collections.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updates,
              title: updates.title ? updates.title.trim() : c.title,
              updatedAt: new Date().toISOString()
            }
          : c
      )
    }));

    get().addToast({
      title: 'Collection updated',
      type: 'success'
    });

    return { success: true };
  },

  deleteCollection: (id) => {
    const target = get().collections.find((c) => c.id === id);
    if (!target) return { success: false, error: 'Collection not found' };
    if (target.isDefault) {
      return { success: false, error: 'Cannot delete the default collection' };
    }

    set((state) => ({
      collections: state.collections.filter((c) => c.id !== id)
    }));

    get().addToast({
      title: 'Collection deleted',
      description: `"${target.title}" was removed.`,
      type: 'info'
    });

    return { success: true };
  },

  toggleSaveBrand: (brandRefId) => {
    const cols = get().collections;
    const brandCol = cols.find((c) => c.id === 'col-default-brands') || cols.find((c) => c.isDefault) || cols[0];
    if (!brandCol) return false;

    const alreadySaved = brandCol.referenceIds.includes(brandRefId);
    const targetRef = get().references.find((r) => r.id === brandRefId);
    const name = targetRef?.brand.name || 'Brand';

    if (alreadySaved) {
      set((state) => ({
        collections: state.collections.map((c) =>
          c.id === brandCol.id
            ? {
                ...c,
                referenceIds: c.referenceIds.filter((id) => id !== brandRefId),
                updatedAt: new Date().toISOString()
              }
            : c
        )
      }));
      get().addToast({
        title: 'Removed from All Saved Brands',
        description: `"${name}" removed from All Saved Brands.`,
        type: 'info'
      });
      return false;
    } else {
      set((state) => ({
        collections: state.collections.map((c) =>
          c.id === brandCol.id
            ? {
                ...c,
                referenceIds: [brandRefId, ...c.referenceIds],
                updatedAt: new Date().toISOString()
              }
            : c
        )
      }));
      get().addToast({
        title: 'Saved to All Saved Brands',
        description: `"${name}" added to All Saved Brands.`,
        type: 'success'
      });
      return true;
    }
  },

  toggleSaveReference: (referenceId) => {
    const cols = get().collections;
    const refCol = cols.find((c) => c.id === 'col-default-references') || cols.find((c) => c.id === 'col-default-brands') || cols[0];
    if (!refCol) return false;

    const alreadySaved = refCol.referenceIds.includes(referenceId);
    const targetRef = get().references.find((r) => r.id === referenceId);
    const title = targetRef?.brand.name ? `${targetRef.brand.name} reference` : 'Reference';

    if (alreadySaved) {
      set((state) => ({
        collections: state.collections.map((c) =>
          c.id === refCol.id
            ? {
                ...c,
                referenceIds: c.referenceIds.filter((id) => id !== referenceId),
                updatedAt: new Date().toISOString()
              }
            : c
        )
      }));
      get().addToast({
        title: 'Removed from All saved',
        description: `${title} removed from All saved.`,
        type: 'info'
      });
      return false;
    } else {
      set((state) => ({
        collections: state.collections.map((c) =>
          c.id === refCol.id
            ? {
                ...c,
                referenceIds: [referenceId, ...c.referenceIds],
                updatedAt: new Date().toISOString()
              }
            : c
        )
      }));
      get().addToast({
        title: 'Saved to All saved',
        description: `${title} added to All saved.`,
        type: 'success'
      });
      return true;
    }
  },

  isBrandSaved: (brandRefId) => {
    const brandCol = get().collections.find((c) => c.id === 'col-default-brands');
    return Boolean(brandCol?.referenceIds.includes(brandRefId));
  },

  isReferenceSaved: (referenceId) => {
    const refCol = get().collections.find((c) => c.id === 'col-default-references');
    if (refCol?.referenceIds.includes(referenceId)) return true;
    return get().collections.some((c) => c.referenceIds.includes(referenceId));
  },

  toggleBookmark: (referenceId) => {
    return get().toggleSaveBrand(referenceId);
  },

  toggleReferenceInCollection: (collectionId, referenceId) => {
    set((state) => ({
      collections: state.collections.map((col) => {
        if (col.id !== collectionId) return col;
        const exists = col.referenceIds.includes(referenceId);
        return {
          ...col,
          referenceIds: exists
            ? col.referenceIds.filter((id) => id !== referenceId)
            : [referenceId, ...col.referenceIds],
          updatedAt: new Date().toISOString()
        };
      })
    }));
  },

  removeReferenceFromCollection: (collectionId, referenceId) => {
    set((state) => ({
      collections: state.collections.map((col) =>
        col.id === collectionId
          ? {
              ...col,
              referenceIds: col.referenceIds.filter((id) => id !== referenceId),
              updatedAt: new Date().toISOString()
            }
          : col
      )
    }));
  },

  removeReferenceFromAllCollections: (referenceId) => {
    set((state) => ({
      collections: state.collections.map((col) => ({
        ...col,
        referenceIds: col.referenceIds.filter((id) => id !== referenceId),
        updatedAt: new Date().toISOString()
      }))
    }));
  },

  isBookmarked: (referenceId) => {
    const cols = get().collections;
    return cols.some((c) => c.referenceIds.includes(referenceId));
  },

  // 3x4 Feed Preview Publik
  previewSlots: Array.from({ length: 12 }, (_, i) => ({
    index: i,
    aspectRatio: '1:1'
  })),
  previewAspectRatio: '1:1',

  setPreviewAspectRatio: (ratio) => {
    set({
      previewAspectRatio: ratio,
      previewSlots: get().previewSlots.map((s) => ({ ...s, aspectRatio: ratio }))
    });
  },

  setSlotMedia: (index, mediaId, objectUrl) => {
    set((state) => ({
      previewSlots: state.previewSlots.map((slot) =>
        slot.index === index
          ? { ...slot, mediaId, objectUrl }
          : slot
      )
    }));
  },

  swapSlots: (sourceIndex, targetIndex) => {
    const slots = [...get().previewSlots];
    const sourceSlot = slots.find((s) => s.index === sourceIndex);
    const targetSlot = slots.find((s) => s.index === targetIndex);
    if (!sourceSlot || !targetSlot) return;

    const tempMediaId = sourceSlot.mediaId;
    const tempUrl = sourceSlot.objectUrl;
    const tempCaption = sourceSlot.caption;

    sourceSlot.mediaId = targetSlot.mediaId;
    sourceSlot.objectUrl = targetSlot.objectUrl;
    sourceSlot.caption = targetSlot.caption;

    targetSlot.mediaId = tempMediaId;
    targetSlot.objectUrl = tempUrl;
    targetSlot.caption = tempCaption;

    set({ previewSlots: slots });
  },

  deleteSlotMedia: (index) => {
    set((state) => ({
      previewSlots: state.previewSlots.map((slot) =>
        slot.index === index
          ? { ...slot, mediaId: undefined, objectUrl: undefined, caption: undefined }
          : slot
      )
    }));
  },

  clearAllSlots: () => {
    set({
      previewSlots: Array.from({ length: 12 }, (_, i) => ({
        index: i,
        aspectRatio: get().previewAspectRatio
      }))
    });
  },

  // Filters & Search Publik
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  selectedFormats: [],
  toggleFormatFilter: (format) => {
    const current = get().selectedFormats;
    set({
      selectedFormats: current.includes(format)
        ? current.filter((f) => f !== format)
        : [...current, format]
    });
  },

  selectedIndustries: [],
  toggleIndustryFilter: (industry) => {
    const current = get().selectedIndustries;
    set({
      selectedIndustries: current.includes(industry)
        ? current.filter((i) => i !== industry)
        : [...current, industry]
    });
  },

  selectedStyles: [],
  toggleStyleFilter: (style) => {
    const current = get().selectedStyles;
    set({
      selectedStyles: current.includes(style)
        ? current.filter((s) => s !== style)
        : [...current, style]
    });
  },

  selectedColors: [],
  toggleColorFilter: (color) => {
    const current = get().selectedColors;
    set({
      selectedColors: current.includes(color)
        ? current.filter((c) => c !== color)
        : [...current, color]
    });
  },

  resetFilters: () => {
    set({
      selectedFormats: [],
      selectedIndustries: [],
      selectedStyles: [],
      selectedColors: [],
      searchQuery: ''
    });
  },

  // ==========================================
  // 2. SISI ADMIN INTERNAL (TERPISAH TOTAL)
  // ==========================================
  adminSession: (() => {
    const stored = safeGetStorage<AdminUser | null>('referency_admin_session', null);
    if (stored && (stored.role as string) === 'Admin') {
      return { ...stored, role: 'Contributor' as AdminRole };
    }
    return stored;
  })(),

  loginAdmin: (role: AdminRole, user?: AdminUser) => {
    const admin = user || get().adminTeam.find(a => a.role === role) || initialAdminUsersList[0];
    safeSetStorage('referency_admin_session', admin);
    set({ adminSession: admin });
    get().logActivity('Masuk ke Admin Portal', `${admin.name} (${role})`, 'Admin');
    get().addToast({
      title: `Selamat datang, ${admin.name}!`,
      description: `Masuk sebagai ${role}. Mode prototype aktif.`,
      type: 'success'
    });
  },

  switchAdminRole: (role: AdminRole) => {
    const current = get().adminSession;
    if (current && current.role === role) return;
    const targetAdmin = get().adminTeam.find(a => a.role === role) || 
      (role === 'Super Admin' ? initialAdminUsersList[0] : initialAdminUsersList[1]);
    safeSetStorage('referency_admin_session', targetAdmin);
    set({ adminSession: targetAdmin });
    get().logActivity(`Beralih role ke ${role}`, targetAdmin.name, 'Admin');
    get().addToast({
      title: `Role Diubah: ${role}`,
      description: `Akses halaman dan menu navigasi kini disesuaikan untuk ${role}.`,
      type: 'info'
    });
  },

  logoutAdmin: () => {
    safeSetStorage('referency_admin_session', null);
    set({ adminSession: null });
    get().addToast({
      title: 'Admin telah keluar',
      description: 'Sesi administrasi telah ditutup.',
      type: 'info'
    });
  },

  // Admin Categories
  adminCategories: safeGetStorage<string[]>('referency_admin_categories', initialCategoriesList),

  addAdminCategory: (category: string) => {
    const trimmed = category.trim();
    if (!trimmed) return;
    const current = get().adminCategories;
    if (current.some(c => c.toLowerCase() === trimmed.toLowerCase())) return;
    const updated = [...current, trimmed];
    safeSetStorage('referency_admin_categories', updated);
    set({ adminCategories: updated });
    get().logActivity('Added New Category', trimmed, 'Brand');
    get().addToast({
      title: 'Category Added',
      description: `Category "${trimmed}" is now available.`,
      type: 'success'
    });
  },

  // Admin Brands Management (Independent from User app)
  adminBrands: (() => {
    const stored = safeGetStorage<Brand[]>('referency_admin_brands', []);
    if (!stored || stored.length === 0) {
      return initialBrandsList;
    }
    const merged = stored.map(b => {
      const match = initialBrandsList.find(ib => ib.id === b.id || ib.name.toLowerCase() === b.name.toLowerCase());
      if (match) {
        return {
          ...b,
          logoUrl: match.logoUrl || b.logoUrl,
          logoBg: match.logoBg || b.logoBg,
          logoTextColor: match.logoTextColor || b.logoTextColor,
          website: b.website || match.website,
          category: b.category || match.category
        };
      }
      return b;
    });

    for (const initBrand of initialBrandsList) {
      if (!merged.some(m => m.id === initBrand.id || m.name.toLowerCase() === initBrand.name.toLowerCase())) {
        merged.push(initBrand);
      }
    }

    return merged;
  })(),

  addBrand: (brandData, submitForReview = false) => {
    const id = `brand-${Date.now()}`;
    const status: BrandStatus = submitForReview ? 'Menunggu Review' : 'Draft';
    const session = get().adminSession;
    const submitterName = session ? `${session.name} (${session.role})` : 'David Miller (Admin)';
    const now = new Date().toISOString();

    const newBrand: Brand = {
      ...brandData,
      id,
      status,
      submittedBy: submitterName,
      submittedAt: now,
      createdAt: now,
      updatedAt: now
    };

    const updated = [newBrand, ...get().adminBrands];
    safeSetStorage('referency_admin_brands', updated);
    set({ adminBrands: updated });

    get().logActivity(
      submitForReview ? 'Submitted Brand for review' : 'Saved Brand draft',
      newBrand.name,
      'Brand'
    );

    get().addToast({
      title: submitForReview ? 'Brand Submitted' : 'Brand Draft Saved',
      description: submitForReview 
        ? `Brand "${newBrand.name}" was submitted for review.` 
        : `Brand "${newBrand.name}" saved as draft.`,
      type: 'success'
    });

    return newBrand;
  },

  updateBrand: (id, updates) => {
    const updated = get().adminBrands.map(b => 
      b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
    );
    safeSetStorage('referency_admin_brands', updated);
    set({ adminBrands: updated });
    get().addToast({
      title: 'Brand Updated',
      description: 'Brand changes saved successfully.',
      type: 'success'
    });
  },

  submitBrandForReview: (id) => {
    const session = get().adminSession;
    const submitterName = session ? `${session.name} (${session.role})` : 'David Miller (Admin)';
    const brand = get().adminBrands.find(b => b.id === id);
    if (!brand) return;

    const updated = get().adminBrands.map(b => 
      b.id === id ? {
        ...b,
        status: 'Menunggu Review' as BrandStatus,
        submittedBy: submitterName,
        submittedAt: new Date().toISOString(),
        reviewNote: undefined,
        updatedAt: new Date().toISOString()
      } : b
    );

    safeSetStorage('referency_admin_brands', updated);
    set({ adminBrands: updated });

    get().logActivity('Submitted Brand for review', brand.name, 'Brand');
    get().addToast({
      title: 'Brand Submitted',
      description: `"${brand.name}" has been submitted for review.`,
      type: 'success'
    });
  },

  reviewBrand: (id, decision, reviewNote) => {
    const session = get().adminSession;
    const reviewerName = session ? `${session.name} (${session.role})` : 'Sarah Connor (Super Admin)';
    const brand = get().adminBrands.find(b => b.id === id);
    if (!brand) return;

    const updated = get().adminBrands.map(b => 
      b.id === id ? {
        ...b,
        status: decision,
        reviewedBy: reviewerName,
        reviewedAt: new Date().toISOString(),
        reviewNote: decision === 'Ditolak' ? (reviewNote || 'Rejected without additional notes') : undefined,
        updatedAt: new Date().toISOString()
      } : b
    );

    safeSetStorage('referency_admin_brands', updated);
    set({ adminBrands: updated });

    get().logActivity(
      decision === 'Disetujui' ? 'Approved Brand' : 'Rejected Brand',
      brand.name,
      'Brand',
      reviewNote
    );

    get().addToast({
      title: decision === 'Disetujui' ? 'Brand Approved' : 'Brand Rejected',
      description: decision === 'Disetujui' 
        ? `Brand "${brand.name}" has been approved.` 
        : `Brand "${brand.name}" was returned with revision notes.`,
      type: decision === 'Disetujui' ? 'success' : 'warning'
    });
  },

  connectInstagramAccount: (brandId, username, autoResync) => {
    const brand = get().adminBrands.find(b => b.id === brandId);
    if (!brand) return [];

    const cleanUsername = username.replace(/^@/, '').trim();
    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const updatedBrand: Brand = {
      ...brand,
      instagramAccount: {
        username: cleanUsername,
        connectedAt: now.toISOString(),
        autoResyncEnabled: autoResync,
        lastSyncAt: now.toISOString(),
        nextSyncAt: autoResync ? nextMonth.toISOString() : undefined
      },
      updatedAt: now.toISOString()
    };

    const updatedBrands = get().adminBrands.map(b => b.id === brandId ? updatedBrand : b);
    safeSetStorage('referency_admin_brands', updatedBrands);

    // Generate mock sync items
    const newSyncItems = generateMockInstagramPosts(updatedBrand, cleanUsername, 8);
    
    // Avoid duplicates
    const currentAdminRefs = get().adminReferences;
    const filteredNewItems = newSyncItems.filter(item => 
      !currentAdminRefs.some(r => r.brandId === brandId && r.title === item.title)
    );

    const updatedAdminRefs = [...filteredNewItems, ...currentAdminRefs];
    safeSetStorage('referency_admin_references', updatedAdminRefs);

    set({ adminBrands: updatedBrands, adminReferences: updatedAdminRefs });

    get().logActivity('Synced Instagram Account', `@${cleanUsername} (${brand.name})`, 'Sync');
    get().addToast({
      title: 'Instagram Connected',
      description: `Sync complete. ${filteredNewItems.length} items ready for curation.`,
      type: 'success'
    });

    return filteredNewItems;
  },

  updateBrandResyncSetting: (brandId, autoResync) => {
    const brand = get().adminBrands.find(b => b.id === brandId);
    if (!brand || !brand.instagramAccount) return;

    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const updatedBrands = get().adminBrands.map(b => {
      if (b.id !== brandId) return b;
      return {
        ...b,
        instagramAccount: {
          ...b.instagramAccount!,
          autoResyncEnabled: autoResync,
          nextSyncAt: autoResync ? nextMonth.toISOString() : undefined
        },
        updatedAt: now.toISOString()
      };
    });

    safeSetStorage('referency_admin_brands', updatedBrands);
    set({ adminBrands: updatedBrands });

    get().addToast({
      title: 'Re-sync Settings Updated',
      description: autoResync 
        ? 'Monthly auto re-sync is enabled.' 
        : 'Auto re-sync disabled.',
      type: 'info'
    });
  },

  simulateBrandResync: (brandId) => {
    const brand = get().adminBrands.find(b => b.id === brandId);
    if (!brand || !brand.instagramAccount) return 0;

    const username = brand.instagramAccount.username;
    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    // Generate 4 fresh mock posts
    const freshPosts = generateMockInstagramPosts(brand, username, 4);

    const currentAdminRefs = get().adminReferences;
    const nonDuplicates = freshPosts.filter(item => 
      !currentAdminRefs.some(r => r.brandId === brandId && r.title === item.title)
    );

    const updatedAdminRefs = [...nonDuplicates, ...currentAdminRefs];
    safeSetStorage('referency_admin_references', updatedAdminRefs);

    const updatedBrands = get().adminBrands.map(b => {
      if (b.id !== brandId) return b;
      return {
        ...b,
        instagramAccount: {
          ...b.instagramAccount!,
          lastSyncAt: now.toISOString(),
          nextSyncAt: b.instagramAccount!.autoResyncEnabled ? nextMonth.toISOString() : undefined
        },
        updatedAt: now.toISOString()
      };
    });

    safeSetStorage('referency_admin_brands', updatedBrands);
    set({ adminBrands: updatedBrands, adminReferences: updatedAdminRefs });

    get().logActivity('Simulated Monthly Re-sync', `@${username} (${brand.name})`, 'Sync');
    get().addToast({
      title: 'Re-sync Completed',
      description: `${nonDuplicates.length} new items imported for curation.`,
      type: 'success'
    });

    return nonDuplicates.length;
  },

  // Admin References (Internal Curation, Sync & Reviews)
  adminReferences: (() => {
    const raw = safeGetStorage<ReferenceItem[]>('referency_admin_references', initialAdminReferencesList);
    const cleaned: ReferenceItem[] = raw.map(r => {
      const initMatch = initialAdminReferencesList.find(ir => ir.id === r.id);
      let caption = r.title;
      // If cached reference still has an old short 1-line title, upgrade it to a 3-paragraph caption
      if (initMatch && !caption.includes('\n\n')) {
        caption = initMatch.title;
      } else if (!caption.includes('\n\n') && caption.length < 120) {
        const bName = r.brand?.name || 'Brand';
        caption = `${caption} — Eksplorasi pendekatan visual terbaru dari ${bName} yang memadukan komposisi bersih, tipografi modern, serta pesan produk yang kuat untuk menarik perhatian audiens sejak pandangan pertama.\n\nDirancang untuk menjaga konsistensi identitas ${bName} di setiap titik sentuh digital, konten ini menonjolkan kejelasan informasi sekaligus daya tarik estetika yang relevan dengan keseharian pengguna.\n\nSimpan referensi ini sebagai inspirasi kampanye berikutnya dan kunjungi profil resmi @${r.creator?.handle || bName.toLowerCase().replace(/\s+/g, '')} untuk melihat rangkaian seri lengkapnya.\n\n#${bName.replace(/\s+/g, '')} #VisualInspiration #CreativeCuration #SocialMediaDesign`;
      }
      return {
        ...r,
        title: caption,
        status: (r.status as string) === 'Belum Dipilih' ? ('Menunggu Review' as ReferenceItemStatus) : r.status,
        format: (r.format as string) === 'Carousel' ? ('Single Post' as ReferenceFormat) : r.format,
        submittedBy: r.submittedBy || 'David Miller (Admin)'
      };
    });

    for (const initRef of initialAdminReferencesList) {
      if (!cleaned.some(c => c.id === initRef.id)) {
        cleaned.push(initRef);
      }
    }

    return cleaned;
  })(),

  addManualReference: (refData) => {
    const brand = get().adminBrands.find(b => b.id === refData.brandId);
    const session = get().adminSession;
    const submitterName = session ? `${session.name} (${session.role})` : 'David Miller (Admin)';
    const now = new Date().toISOString();
    const id = `manual-ref-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const status: ReferenceItemStatus = refData.submitForReview ? 'Menunggu Review' : 'Draft';

    const newRef: ReferenceItem = {
      id,
      brandId: refData.brandId,
      title: refData.title,
      brand: brand || {
        id: refData.brandId,
        name: 'Brand Referensi',
        category: 'Services',
        status: 'Disetujui'
      },
      creator: {
        name: session ? session.name : 'Curator Studio',
        handle: 'curator_referency',
        avatar: session?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
      },
      coverImage: refData.image,
      images: [refData.image],
      format: refData.format || (refData.contentType === 'Vertical' ? 'Story' : 'Single Post'),
      contentType: refData.contentType,
      source: 'Manual',
      sourceUrl: refData.sourceUrl,
      category: (brand?.category as any) || 'Services',
      industry: (brand?.category as any) || 'Services',
      style: refData.styles || ['Manual Entry', 'Design Reference'],
      colors: ['#0F172A', '#38BDF8'],
      status,
      submittedBy: submitterName,
      submittedAt: now,
      createdAt: now
    };

    const updated = [newRef, ...get().adminReferences];
    safeSetStorage('referency_admin_references', updated);
    set({ adminReferences: updated });

    get().logActivity(
      refData.submitForReview ? 'Submitted Manual Reference' : 'Saved Manual Reference Draft',
      refData.title,
      'Referensi'
    );

    if (!refData.silent) {
      get().addToast({
        title: refData.submitForReview ? 'Reference Submitted' : 'Reference Draft Saved',
        description: refData.submitForReview 
          ? `Reference "${refData.title}" submitted for review.` 
          : `Reference saved as draft.`,
        type: 'success'
      });
    }

    return newRef;
  },

  batchSubmitSyncItems: (referenceIds) => {
    const session = get().adminSession;
    const submitterName = session ? `${session.name} (${session.role})` : 'David Miller (Admin)';
    const now = new Date().toISOString();

    const updated = get().adminReferences.map(r => {
      if (referenceIds.includes(r.id)) {
        return {
          ...r,
          status: 'Menunggu Review' as ReferenceItemStatus,
          submittedBy: submitterName,
          submittedAt: now
        };
      }
      return r;
    });

    safeSetStorage('referency_admin_references', updated);
    set({ adminReferences: updated });

    get().logActivity(
      `Submitted ${referenceIds.length} curated items for review`,
      `${referenceIds.length} items`,
      'Referensi'
    );

    get().addToast({
      title: 'Curation Submitted',
      description: `${referenceIds.length} references submitted for Super Admin review.`,
      type: 'success'
    });
  },

  submitScrapedReferences: (brandId, items, handle) => {
    const brand = get().adminBrands.find(b => b.id === brandId);
    if (!brand || items.length === 0) return;

    const session = get().adminSession;
    const submitterName = session ? `${session.name} (${session.role})` : 'David Miller (Contributor)';
    const now = new Date().toISOString();

    const preparedItems: ReferenceItem[] = items.map((item) => ({
      ...item,
      brandId,
      status: 'Menunggu Review' as ReferenceItemStatus,
      submittedBy: submitterName,
      submittedAt: now,
      createdAt: item.createdAt || now
    }));

    const currentAdminRefs = get().adminReferences;
    const nonDuplicates = preparedItems.filter(item => 
      !currentAdminRefs.some(r => r.brandId === brandId && (r.id === item.id || r.title === item.title))
    );

    const updatedAdminRefs = [...nonDuplicates, ...currentAdminRefs];
    safeSetStorage('referency_admin_references', updatedAdminRefs);

    const cleanUsername = (handle || brand.instagramAccount?.username || '').replace(/^@/, '').trim();
    const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const updatedBrands = get().adminBrands.map(b => {
      if (b.id !== brandId) return b;
      return {
        ...b,
        instagramAccount: {
          username: cleanUsername || b.instagramAccount?.username || b.name.toLowerCase().replace(/\s+/g, ''),
          connectedAt: b.instagramAccount?.connectedAt || now,
          autoResyncEnabled: b.instagramAccount?.autoResyncEnabled ?? true,
          lastSyncAt: now,
          nextSyncAt: (b.instagramAccount?.autoResyncEnabled ?? true) ? nextMonth.toISOString() : undefined
        },
        updatedAt: now
      };
    });

    safeSetStorage('referency_admin_brands', updatedBrands);
    set({ adminBrands: updatedBrands, adminReferences: updatedAdminRefs });

    get().logActivity(
      `Submitted ${nonDuplicates.length} scraped Instagram items for review`,
      `@${cleanUsername || brand.name}`,
      'Referensi'
    );

    get().addToast({
      title: 'Submitted for Review',
      description: `${nonDuplicates.length} reference(s) from Instagram submitted for Super Admin review.`,
      type: 'success'
    });
  },

  reviewReference: (id, decision, reviewNote) => {
    const session = get().adminSession;
    const reviewerName = session ? `${session.name} (${session.role})` : 'Sarah Connor (Super Admin)';
    const ref = get().adminReferences.find(r => r.id === id);
    if (!ref) return;

    const updated = get().adminReferences.map(r => 
      r.id === id ? {
        ...r,
        status: decision,
        reviewedBy: reviewerName,
        reviewedAt: new Date().toISOString(),
        reviewNote: decision === 'Ditolak' ? reviewNote : undefined
      } : r
    );

    safeSetStorage('referency_admin_references', updated);
    set({ adminReferences: updated });

    get().logActivity(
      decision === 'Disetujui' ? 'Approved Reference' : 'Rejected Reference',
      ref.title,
      'Referensi',
      reviewNote
    );

    get().addToast({
      title: decision === 'Disetujui' ? 'Reference Approved' : 'Reference Rejected',
      description: decision === 'Disetujui' 
        ? `"${ref.title}" approved.` 
        : `"${ref.title}" rejected.`,
      type: decision === 'Disetujui' ? 'success' : 'warning'
    });
  },

  batchReviewReferences: (ids, decision, reviewNote) => {
    const session = get().adminSession;
    const reviewerName = session ? `${session.name} (${session.role})` : 'Sarah Connor (Super Admin)';
    const now = new Date().toISOString();

    const updated = get().adminReferences.map(r => {
      if (ids.includes(r.id)) {
        return {
          ...r,
          status: decision,
          reviewedBy: reviewerName,
          reviewedAt: now,
          reviewNote: decision === 'Ditolak' ? reviewNote : undefined
        };
      }
      return r;
    });

    safeSetStorage('referency_admin_references', updated);
    set({ adminReferences: updated });

    get().logActivity(
      `${decision === 'Disetujui' ? 'Approved' : 'Rejected'} ${ids.length} References`,
      `${ids.length} references`,
      'Referensi',
      reviewNote
    );

    get().addToast({
      title: `${ids.length} References ${decision === 'Disetujui' ? 'Approved' : 'Rejected'}`,
      description: decision === 'Disetujui' 
        ? `${ids.length} items approved.` 
        : `${ids.length} items rejected.`,
      type: decision === 'Disetujui' ? 'success' : 'warning'
    });
  },

  // Admin Team
  adminTeam: (() => {
    const stored = safeGetStorage<AdminUser[]>('referency_admin_team', []);
    if (!stored || stored.length === 0) {
      return initialAdminUsersList;
    }
    return stored.map(a => {
      const match = initialAdminUsersList.find(ia => ia.id === a.id || ia.email === a.email);
      if (match && !a.lastActiveAt) {
        return { ...a, lastActiveAt: match.lastActiveAt };
      }
      return a;
    });
  })(),

  addAdminUser: (userData) => {
    const newAdmin: AdminUser = {
      ...userData,
      id: `admin-${Date.now()}`,
      status: userData.status || 'Aktif',
      submissionsCount: 0,
      createdAt: new Date().toISOString()
    };
    const updated = [...get().adminTeam, newAdmin];
    safeSetStorage('referency_admin_team', updated);
    set({ adminTeam: updated });
    get().logActivity('Added New Admin Account', `${newAdmin.name} (${newAdmin.role})`, 'Admin');
    get().addToast({
      title: 'Admin Added',
      description: `${newAdmin.name} registered as ${newAdmin.role}.`,
      type: 'success'
    });
  },

  updateAdminUser: (id, updates) => {
    const updated = get().adminTeam.map(a => a.id === id ? { ...a, ...updates } : a);
    safeSetStorage('referency_admin_team', updated);
    set({ adminTeam: updated });
    get().addToast({
      title: 'Admin Account Updated',
      description: 'Admin details updated successfully.',
      type: 'success'
    });
  },

  toggleAdminStatus: (id) => {
    const admin = get().adminTeam.find(a => a.id === id);
    if (!admin) return;
    const newStatus: 'Aktif' | 'Nonaktif' = admin.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
    const updated = get().adminTeam.map(a => a.id === id ? { ...a, status: newStatus } : a);
    safeSetStorage('referency_admin_team', updated);
    set({ adminTeam: updated });
    get().logActivity(`Changed Admin status to ${newStatus}`, admin.name, 'Admin');
    get().addToast({
      title: `Admin Status: ${newStatus === 'Aktif' ? 'Active' : 'Inactive'}`,
      description: `${admin.name} is now ${newStatus === 'Aktif' ? 'active' : 'inactive'}.`,
      type: 'info'
    });
  },

  // Admin Managed Users
  adminManagedUsers: (() => {
    const stored = safeGetStorage<ManagedUser[]>('referency_admin_users', []);
    if (!stored || stored.length === 0) {
      return initialManagedUsersList;
    }
    const merged = stored.map(u => {
      const match = initialManagedUsersList.find(iu => iu.id === u.id || iu.email === u.email);
      if (match) {
        return {
          ...u,
          lastActiveAt: u.lastActiveAt || match.lastActiveAt,
          joinedAt: u.joinedAt || match.joinedAt
        };
      }
      return u;
    });

    for (const iu of initialManagedUsersList) {
      if (!merged.some(m => m.id === iu.id || m.email === iu.email)) {
        merged.push(iu);
      }
    }

    return merged;
  })(),

  toggleUserStatus: (id) => {
    const user = get().adminManagedUsers.find(u => u.id === id);
    if (!user) return;
    const newStatus: 'Aktif' | 'Nonaktif' = user.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
    const updated = get().adminManagedUsers.map(u => u.id === id ? { ...u, status: newStatus } : u);
    safeSetStorage('referency_admin_users', updated);
    set({ adminManagedUsers: updated });
    get().logActivity(`Changed User status to ${newStatus}`, user.name, 'User');
    get().addToast({
      title: `User Status: ${newStatus === 'Aktif' ? 'Active' : 'Inactive'}`,
      description: `${user.name} is now ${newStatus === 'Aktif' ? 'active' : 'inactive'}.`,
      type: 'info'
    });
  },

  // Admin Activity Logs
  adminActivityLogs: safeGetStorage<ActivityLog[]>('referency_admin_logs', initialActivityLogs),

  logActivity: (action, targetTitle, targetType, note) => {
    const session = get().adminSession;
    const log: ActivityLog = {
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      actorName: session ? session.name : 'Admin System',
      actorRole: session ? session.role : 'Super Admin',
      action,
      targetTitle,
      targetType,
      timestamp: new Date().toISOString(),
      note
    };
    const updated = [log, ...get().adminActivityLogs].slice(0, 50);
    safeSetStorage('referency_admin_logs', updated);
    set({ adminActivityLogs: updated });
  },

  // Reset Prototype Data Sisi Admin (Hanya Reset Data Admin, Tidak Sentuh Data User)
  resetDemoData: () => {
    localStorage.removeItem('referency_admin_brands');
    localStorage.removeItem('referency_admin_references');
    localStorage.removeItem('referency_admin_categories');
    localStorage.removeItem('referency_admin_team');
    localStorage.removeItem('referency_admin_users');
    localStorage.removeItem('referency_admin_logs');
    localStorage.removeItem('referency_admin_session');

    set({
      adminBrands: initialBrandsList,
      adminReferences: initialAdminReferencesList,
      adminTeam: initialAdminUsersList,
      adminManagedUsers: initialManagedUsersList,
      adminActivityLogs: initialActivityLogs,
      adminCategories: initialCategoriesList,
      adminSession: initialAdminUsersList[0]
    });

    safeSetStorage('referency_admin_session', initialAdminUsersList[0]);

    get().addToast({
      title: 'Admin Demo Data Reset',
      description: 'All internal prototype data has been reset to default state.',
      type: 'success'
    });
  },

  // UI States & Modals
  isAuthModalOpen: false,
  authModalReason: undefined,
  openAuthModal: (reason) => set({ isAuthModalOpen: true, authModalReason: reason }),
  closeAuthModal: () => set({ isAuthModalOpen: false, authModalReason: undefined }),

  activeDetailReferenceId: null,
  openDetailModal: (refId) => set({ activeDetailReferenceId: refId }),
  closeDetailModal: () => set({ activeDetailReferenceId: null }),

  saveToCollectionRefId: null,
  openSaveToCollectionModal: (refId) => set({ saveToCollectionRefId: refId }),
  closeSaveToCollectionModal: () => set({ saveToCollectionRefId: null }),

  // Toasts
  toasts: [],
  addToast: (toast) => {
    const now = Date.now();
    const signature = `${toast.title}|${toast.description || ''}|${toast.type || 'info'}`;
    // Safeguard: Drop identical toast requests fired within 450ms (prevents duplicate triggers across app)
    if (signature === lastToastSignature && now - lastToastTime < 450) {
      return '';
    }
    lastToastSignature = signature;
    lastToastTime = now;

    const id = `toast-${now}-${Math.random().toString(36).substring(2, 6)}`;
    const duration = toast.duration ?? 5000;
    const newToast: ToastMessage = { ...toast, id, duration };
    set((state) => ({
      // Newest toast enters at the top of the stack (index 0)
      toasts: [newToast, ...state.toasts].slice(0, 5)
    }));
    return id;
  },
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    }));
  },

  // Theme
  theme: 'light',
  setTheme: (theme) => set({ theme })
}));
