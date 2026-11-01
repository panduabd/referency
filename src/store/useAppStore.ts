import { create } from 'zustand';
import { 
  ReferenceItem, 
  Collection, 
  FeedSlot, 
  UserProfile, 
  AdminUser, 
  UserRole, 
  AdminRole, 
  ReferenceFormat, 
  ReferenceIndustry, 
  ToastMessage 
} from '../types';
import { initialReferences, initialCollections, defaultUserProfile, defaultAdminUsers } from '../lib/mockData';

interface AppState {
  // Auth & Roles
  userRole: UserRole;
  userProfile: UserProfile;
  adminSession: AdminUser | null;
  setUserRole: (role: UserRole) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  loginAsUser: () => void;
  logoutUser: () => void;
  loginAdmin: (role: AdminRole) => void;
  logoutAdmin: () => void;

  // References Data & CMS
  references: ReferenceItem[];
  updateReferenceStatus: (id: string, status: 'approved' | 'pending' | 'rejected') => void;
  toggleFeatured: (id: string) => void;
  updateReferenceTags: (id: string, tags: string[]) => void;

  // Collections
  collections: Collection[];
  createCollection: (title: string, description?: string, isPrivate?: boolean) => { success: boolean; error?: string };
  updateCollection: (id: string, updates: { title?: string; description?: string; isPrivate?: boolean }) => { success: boolean; error?: string };
  deleteCollection: (id: string) => { success: boolean; error?: string };
  toggleBookmark: (referenceId: string) => boolean; // returns true if now bookmarked
  toggleReferenceInCollection: (collectionId: string, referenceId: string) => void;
  removeReferenceFromCollection: (collectionId: string, referenceId: string) => void;
  removeReferenceFromAllCollections: (referenceId: string) => void;
  isBookmarked: (referenceId: string) => boolean;

  // 3x4 Instagram Feed Preview
  previewSlots: FeedSlot[];
  previewAspectRatio: '1:1' | '4:5';
  setPreviewAspectRatio: (ratio: '1:1' | '4:5') => void;
  setSlotMedia: (index: number, mediaId: string, objectUrl: string) => void;
  swapSlots: (sourceIndex: number, targetIndex: number) => void;
  deleteSlotMedia: (index: number) => void;
  clearAllSlots: () => void;

  // Search & Filters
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

  // UI States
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

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => string;
  removeToast: (id: string) => void;

  // Theme
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

// Initial 12 empty slots
const initial12Slots: FeedSlot[] = Array.from({ length: 12 }, (_, i) => ({
  index: i,
  aspectRatio: '1:1'
}));

export const useAppStore = create<AppState>((set, get) => ({
  // Auth & Roles
  userRole: (localStorage.getItem('referency_role') as UserRole) || 'Guest',
  userProfile: defaultUserProfile,
  adminSession: null,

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

  loginAdmin: (role: AdminRole) => {
    const admin = defaultAdminUsers.find(a => a.role === role) || defaultAdminUsers[0];
    set({ adminSession: admin });
    get().addToast({
      title: `Signed in as ${role}`,
      description: `Welcome to the Admin Portal. Clean minimalism dashboard ready.`,
      type: 'success'
    });
  },

  logoutAdmin: () => {
    set({ adminSession: null });
    get().addToast({
      title: 'Admin signed out',
      type: 'info'
    });
  },

  // References Data & CMS
  references: initialReferences,

  updateReferenceStatus: (id, status) => {
    set((state) => ({
      references: state.references.map((ref) =>
        ref.id === id ? { ...ref, status } : ref
      )
    }));
    get().addToast({
      title: `Reference ${status}`,
      description: `Status changed to "${status}". Discover Wall updated immediately.`,
      type: status === 'approved' ? 'success' : 'info'
    });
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

  // Collections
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
      return { success: false, error: 'Cannot delete the default "All Saved References" collection' };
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

  toggleBookmark: (referenceId) => {
    const isCurrentlySaved = get().isBookmarked(referenceId);
    const defaultCol = get().collections.find((c) => c.isDefault);
    if (!defaultCol) return false;

    if (isCurrentlySaved) {
      // Remove from default collection
      set((state) => ({
        collections: state.collections.map((c) =>
          c.isDefault
            ? { ...c, referenceIds: c.referenceIds.filter((id) => id !== referenceId), updatedAt: new Date().toISOString() }
            : c
        )
      }));
      get().addToast({
        title: 'Removed from Saved References',
        type: 'info'
      });
      return false;
    } else {
      // Add to default collection
      set((state) => ({
        collections: state.collections.map((c) =>
          c.isDefault
            ? { ...c, referenceIds: [...c.referenceIds, referenceId], updatedAt: new Date().toISOString() }
            : c
        )
      }));
      get().addToast({
        title: 'Saved to All References',
        description: 'Reference added to your default collection.',
        type: 'success'
      });
      return true;
    }
  },

  toggleReferenceInCollection: (collectionId, referenceId) => {
    set((state) => ({
      collections: state.collections.map((c) => {
        if (c.id !== collectionId) return c;
        const exists = c.referenceIds.includes(referenceId);
        return {
          ...c,
          referenceIds: exists
            ? c.referenceIds.filter((id) => id !== referenceId)
            : [...c.referenceIds, referenceId],
          updatedAt: new Date().toISOString()
        };
      })
    }));
  },

  removeReferenceFromCollection: (collectionId, referenceId) => {
    set((state) => ({
      collections: state.collections.map((c) =>
        c.id === collectionId
          ? { ...c, referenceIds: c.referenceIds.filter((id) => id !== referenceId), updatedAt: new Date().toISOString() }
          : c
      )
    }));

    get().addToast({
      title: 'Removed from collection',
      type: 'info',
      actionLabel: 'Undo',
      onAction: () => {
        get().toggleReferenceInCollection(collectionId, referenceId);
      }
    });
  },

  removeReferenceFromAllCollections: (referenceId) => {
    // Preserve current state for Undo
    const previousCols = get().collections;

    set((state) => ({
      collections: state.collections.map((c) => ({
        ...c,
        referenceIds: c.referenceIds.filter((id) => id !== referenceId),
        updatedAt: new Date().toISOString()
      }))
    }));

    get().addToast({
      title: 'Removed from all collections',
      type: 'info',
      actionLabel: 'Undo',
      onAction: () => {
        set({ collections: previousCols });
      }
    });
  },

  isBookmarked: (referenceId) => {
    const defaultCol = get().collections.find((c) => c.isDefault);
    return defaultCol ? defaultCol.referenceIds.includes(referenceId) : false;
  },

  // 3x4 Feed Preview
  previewSlots: initial12Slots,
  previewAspectRatio: '1:1',

  setPreviewAspectRatio: (ratio) => set({ previewAspectRatio: ratio }),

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
    if (sourceIndex === targetIndex) return;
    set((state) => {
      const newSlots = [...state.previewSlots];
      const sourceSlot = { ...newSlots[sourceIndex] };
      const targetSlot = { ...newSlots[targetIndex] };

      // Swap media contents while keeping slot indices fixed
      newSlots[sourceIndex] = {
        ...targetSlot,
        index: sourceIndex
      };
      newSlots[targetIndex] = {
        ...sourceSlot,
        index: targetIndex
      };

      return { previewSlots: newSlots };
    });
  },

  deleteSlotMedia: (index) => {
    set((state) => {
      const slot = state.previewSlots[index];
      if (slot && slot.objectUrl) {
        URL.revokeObjectURL(slot.objectUrl);
      }
      return {
        previewSlots: state.previewSlots.map((s) =>
          s.index === index ? { index, aspectRatio: state.previewAspectRatio } : s
        )
      };
    });
  },

  clearAllSlots: () => {
    const slots = get().previewSlots;
    slots.forEach((s) => {
      if (s.objectUrl) URL.revokeObjectURL(s.objectUrl);
    });
    set({
      previewSlots: Array.from({ length: 12 }, (_, i) => ({
        index: i,
        aspectRatio: get().previewAspectRatio
      }))
    });
  },

  // Filters & Search
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  selectedFormats: [],
  toggleFormatFilter: (format) => {
    set((state) => ({
      selectedFormats: state.selectedFormats.includes(format)
        ? state.selectedFormats.filter((f) => f !== format)
        : [...state.selectedFormats, format]
    }));
  },
  selectedIndustries: [],
  toggleIndustryFilter: (industry) => {
    set((state) => ({
      selectedIndustries: state.selectedIndustries.includes(industry)
        ? state.selectedIndustries.filter((i) => i !== industry)
        : [...state.selectedIndustries, industry]
    }));
  },
  selectedStyles: [],
  toggleStyleFilter: (style) => {
    set((state) => ({
      selectedStyles: state.selectedStyles.includes(style)
        ? state.selectedStyles.filter((s) => s !== style)
        : [...state.selectedStyles, style]
    }));
  },
  selectedColors: [],
  toggleColorFilter: (color) => {
    set((state) => ({
      selectedColors: state.selectedColors.includes(color)
        ? state.selectedColors.filter((c) => c !== color)
        : [...state.selectedColors, color]
    }));
  },
  resetFilters: () => {
    set({
      searchQuery: '',
      selectedFormats: [],
      selectedIndustries: [],
      selectedStyles: [],
      selectedColors: []
    });
  },

  // UI States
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
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newToast: ToastMessage = { ...toast, id };
    set((state) => ({ toasts: [...state.toasts, newToast] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4500);
    return id;
  },
  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  // Theme
  theme: (localStorage.getItem('referency_theme') as 'light' | 'dark' | 'system') || 'system',
  setTheme: (theme) => {
    localStorage.setItem('referency_theme', theme);
    set({ theme });
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }
}));
