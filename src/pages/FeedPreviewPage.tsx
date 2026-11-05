import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { saveMediaBlob, deleteMediaBlob } from '../lib/storage';
import { 
  RiArrowLeftLine as ArrowLeft,
  RiArrowLeftSLine as ChevronLeft,
  RiArrowRightSLine as ChevronRight,
  RiDeleteBinLine as Trash2, 
  RiRefreshLine as RefreshCw, 
  RiFullscreenLine as Maximize2, 
  RiDownloadLine as Download, 
  RiCloseLine as X,
  RiGridLine as GridIcon,
  RiMovieLine as ReelsIcon,
  RiAddLine as Plus,
  RiSettings4Line as SettingsIcon,
  RiImageAddLine as ImageAddIcon,
  RiDragMove2Line as DragIcon,
  RiLayoutMasonryLine as LayoutIcon,
  RiAspectRatioLine as AspectIcon
} from '@remixicon/react';
import { useDialogAccessibility } from '../lib/useDialogAccessibility';
import iconColor from '../../image/ICONLOGO_COLOR.png';

const InstagramVerifiedBadge: React.FC<{ className?: string; size?: number }> = ({ className = 'w-4 h-4', size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="#4281ff"
    viewBox="0 0 256 256"
    className={className}
    aria-label="Verified Badge"
  >
    <path d="M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"></path>
  </svg>
);

interface MockupProfileSettings {
  username: string;
  avatarUrl: string;
  postsCount: string;
  followersCount: string;
  followingCount: string;
  displayName: string;
  bio: string;
  isVerified: boolean;
}

const GUIDE_HINTS = [
  {
    id: 'format',
    icon: AspectIcon,
    title: 'Format Posts & Reels',
    desc: 'Klik tab Posts (3:4) atau Reels (9:16) di dalam mockup untuk mengubah rasio visual feed.'
  },
  {
    id: 'reorder',
    icon: DragIcon,
    title: 'Drag-and-Drop Reorder',
    desc: 'Tarik dan lepaskan kartu foto langsung di preview untuk menukar urutan feed.'
  },
  {
    id: 'upload',
    icon: LayoutIcon,
    title: 'Upload & Drop Fleksibel',
    desc: 'Klik tanda (+) pada slot atau drag file gambar dari Finder/desktop langsung ke kotak slot mana saja.'
  }
];

export const FeedPreviewPage: React.FC = () => {
  const {
    previewSlots,
    setSlotMedia,
    swapSlots,
    deleteSlotMedia,
    clearAllSlots,
    addToast
  } = useAppStore();

  // Settings & Layout States
  const [viewMode, setViewMode] = useState<'mockup' | 'grid'>('mockup');
  const [contentFormat, setContentFormat] = useState<'posts' | 'reels'>('posts');
  const [totalSlots, setTotalSlots] = useState<number>(12);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Mockup Profile Customization State
  const [profileSettings, setProfileSettings] = useState<MockupProfileSettings>({
    username: 'referency.preview',
    avatarUrl: '',
    postsCount: '12',
    followersCount: '14.2K',
    followingCount: '420',
    displayName: 'Referency Design & Visual Inspo',
    bio: 'Curated brand carousels, editorial layouts, and social feed inspiration.',
    isVerified: true,
  });

  // Temporary Settings for modal editing
  const [tempSettings, setTempSettings] = useState<MockupProfileSettings>(profileSettings);

  // Guide Hints Carousel State
  const [activeHintIndex, setActiveHintIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHintIndex((prev) => (prev + 1) % GUIDE_HINTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Drag and drop & modal states
  const [draggedSlotIndex, setDraggedSlotIndex] = useState<number | null>(null);
  const [dragOverSlotIndex, setDragOverSlotIndex] = useState<number | null>(null);
  const [inspectSlotIndex, setInspectSlotIndex] = useState<number | null>(null);
  const inspectDialogRef = useRef<HTMLDivElement>(null);
  const settingsDialogRef = useRef<HTMLDivElement>(null);

  const closeInspect = useCallback(() => {
    setInspectSlotIndex(null);
  }, []);

  const closeSettings = useCallback(() => {
    setIsSettingsOpen(false);
  }, []);

  useDialogAccessibility({
    isOpen: inspectSlotIndex !== null && !!previewSlots[inspectSlotIndex]?.objectUrl,
    onClose: closeInspect,
    dialogRef: inspectDialogRef,
  });

  useDialogAccessibility({
    isOpen: isSettingsOpen,
    onClose: closeSettings,
    dialogRef: settingsDialogRef,
  });

  // Active slots determined by user choice
  const activeSlots = Array.from({ length: totalSlots }, (_, i) => {
    return previewSlots.find((s) => s.index === i) || { index: i, aspectRatio: '1:1' as const };
  });

  const occupiedCount = activeSlots.filter((s) => s.objectUrl).length;

  // Single File Upload Handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      addToast({
        title: 'Invalid file type',
        description: 'Please upload a JPEG, PNG, or WebP image.',
        type: 'error'
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      addToast({
        title: 'File too large',
        description: 'Maximum image size is 5MB.',
        type: 'error'
      });
      return;
    }

    try {
      const mediaKey = `slot-media-${targetIndex}-${Date.now()}`;
      await saveMediaBlob(mediaKey, file);
      const objectUrl = URL.createObjectURL(file);
      setSlotMedia(targetIndex, mediaKey, objectUrl);

      addToast({
        title: 'Post added to slot',
        description: `Position #${targetIndex + 1} updated.`,
        type: 'success'
      });
    } catch {
      addToast({
        title: 'Upload failed',
        type: 'error'
      });
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  // Avatar upload handler for settings modal
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      addToast({
        title: 'Image too large',
        description: 'Avatar size limit is 3MB.',
        type: 'error',
      });
      return;
    }
    const url = URL.createObjectURL(file);
    setTempSettings((prev) => ({ ...prev, avatarUrl: url }));
  };

  // Drag & Drop Handlers
  const handleDragStart = (index: number) => {
    setDraggedSlotIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverSlotIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverSlotIndex(null);
  };

  const handleDrop = async (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    setDragOverSlotIndex(null);

    // If external files dropped directly from OS
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        addToast({
          title: 'Invalid file type',
          description: 'Please upload a JPEG, PNG, or WebP image.',
          type: 'error'
        });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        addToast({
          title: 'File too large',
          description: 'Maximum image size is 5MB.',
          type: 'error'
        });
        return;
      }

      try {
        const mediaKey = `slot-media-${targetIndex}-${Date.now()}`;
        await saveMediaBlob(mediaKey, file);
        const objectUrl = URL.createObjectURL(file);
        setSlotMedia(targetIndex, mediaKey, objectUrl);
        addToast({
          title: 'Post added to slot',
          description: `Position #${targetIndex + 1} updated.`,
          type: 'success'
        });
      } catch {
        addToast({
          title: 'Upload failed',
          type: 'error'
        });
      }
      return;
    }

    // Internal slot-to-slot swap
    if (draggedSlotIndex !== null && draggedSlotIndex !== targetIndex) {
      swapSlots(draggedSlotIndex, targetIndex);
      addToast({
        title: 'Swapped posts',
        description: `Exchanged slot #${draggedSlotIndex + 1} with slot #${targetIndex + 1}.`,
        type: 'info'
      });
    }
    setDraggedSlotIndex(null);
  };

  // Delete slot post
  const handleDeleteSlot = async (index: number) => {
    const slot = previewSlots.find((s) => s.index === index);
    if (slot && slot.mediaId) {
      try {
        await deleteMediaBlob(slot.mediaId);
      } catch {
        // ignore
      }
    }
    deleteSlotMedia(index);
    addToast({
      title: 'Slot cleared',
      type: 'info'
    });
  };

  // Export Canvas PNG (High-Res)
  const handleExportPNG = async () => {
    if (occupiedCount === 0) {
      addToast({
        title: 'Cannot export empty grid',
        description: 'Upload at least one image before exporting.',
        type: 'warning'
      });
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load watermark icon
    const watermarkImg = new Image();
    watermarkImg.crossOrigin = 'anonymous';
    watermarkImg.src = iconColor;
    await new Promise((resolve) => {
      watermarkImg.onload = resolve;
      watermarkImg.onerror = resolve;
    });

    const cols = 3;
    const rows = Math.ceil(totalSlots / cols);

    if (viewMode === 'grid') {
      // GRID ONLY EXPORT
      const slotWidth = 600;
      const slotHeight = contentFormat === 'posts' ? 800 : Math.round((600 * 16) / 9);
      const gap = 4;
      const padding = 32;
      const headerHeight = 48;

      canvas.width = padding * 2 + cols * slotWidth + (cols - 1) * gap;
      canvas.height = padding * 2 + headerHeight + rows * slotHeight + (rows - 1) * gap;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top-right watermark in grid version (Icon only)
      if (watermarkImg.complete && watermarkImg.naturalWidth > 0) {
        ctx.drawImage(watermarkImg, canvas.width - padding - 28, padding + 4, 28, 28);
      }

      // Draw slots
      let loaded = 0;
      activeSlots.forEach((slot, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = padding + col * (slotWidth + gap);
        const y = padding + headerHeight + row * (slotHeight + gap);

        if (slot.objectUrl) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.src = slot.objectUrl;
          img.onload = () => {
            const imgAspect = img.width / img.height;
            const slotAspect = slotWidth / slotHeight;
            let sx = 0, sy = 0, sWidth = img.width, sHeight = img.height;

            if (imgAspect > slotAspect) {
              sWidth = img.height * slotAspect;
              sx = (img.width - sWidth) / 2;
            } else {
              sHeight = img.width / slotAspect;
              sy = (img.height - sHeight) / 2;
            }

            ctx.drawImage(img, sx, sy, sWidth, sHeight, x, y, slotWidth, slotHeight);
            loaded++;
            if (loaded === occupiedCount) triggerDownload('referency-grid-only');
          };
        } else {
          ctx.fillStyle = '#F3F4F6';
          ctx.fillRect(x, y, slotWidth, slotHeight);
        }
      });
    } else {
      // MOCKUP PREVIEW EXPORT (With profile header, bio, stats, watermark & grid)
      const containerWidth = 960;
      const padding = 44;
      const colsInMockup = 3;
      const gap = 3;
      const slotWidth = Math.floor((containerWidth - padding * 2 - (colsInMockup - 1) * gap) / colsInMockup);
      const slotHeight = contentFormat === 'posts' ? Math.round(slotWidth * (4 / 3)) : Math.round(slotWidth * (16 / 9));
      const headerAreaHeight = 310;

      canvas.width = containerWidth;
      canvas.height = padding + headerAreaHeight + rows * slotHeight + (rows - 1) * gap + padding;

      // Card background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Account top bar
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(profileSettings.username, padding, padding + 28);

      if (profileSettings.isVerified) {
        const verifiedSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="#4281ff" viewBox="0 0 256 256"><path d="M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"></path></svg>`;
        const verifiedImg = new Image();
        verifiedImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(verifiedSvg);
        await new Promise((res) => { verifiedImg.onload = res; verifiedImg.onerror = res; });
        if (verifiedImg.complete && verifiedImg.naturalWidth > 0) {
          ctx.drawImage(verifiedImg, padding + ctx.measureText(profileSettings.username).width + 8, padding + 7, 24, 24);
        }
      }

      // Watermark in Mockup Top-Right (Icon only, replaces three dots)
      if (watermarkImg.complete && watermarkImg.naturalWidth > 0) {
        ctx.drawImage(watermarkImg, canvas.width - padding - 24, padding + 8, 24, 24);
      }

      // Avatar circle
      const avatarX = padding + 40;
      const avatarY = padding + 105;
      const avatarRadius = 40;

      ctx.save();
      ctx.beginPath();
      ctx.arc(avatarX, avatarY, avatarRadius + 3, 0, Math.PI * 2);
      const gradient = ctx.createLinearGradient(avatarX - avatarRadius, avatarY - avatarRadius, avatarX + avatarRadius, avatarY + avatarRadius);
      gradient.addColorStop(0, '#F59E0B');
      gradient.addColorStop(0.5, '#EC4899');
      gradient.addColorStop(1, '#8B5CF6');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(avatarX, avatarY, avatarRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#F3F4F6';
      ctx.fill();
      ctx.clip();

      if (profileSettings.avatarUrl) {
        const avImg = new Image();
        avImg.crossOrigin = 'anonymous';
        avImg.src = profileSettings.avatarUrl;
        await new Promise((res) => { avImg.onload = res; avImg.onerror = res; });
        if (avImg.complete && avImg.naturalWidth > 0) {
          ctx.drawImage(avImg, avatarX - avatarRadius, avatarY - avatarRadius, avatarRadius * 2, avatarRadius * 2);
        }
      } else if (watermarkImg.complete && watermarkImg.naturalWidth > 0) {
        ctx.drawImage(watermarkImg, avatarX - 22, avatarY - 22, 44, 44);
      }
      ctx.restore();

      // Stats row
      const stats = [
        { label: 'posts', val: profileSettings.postsCount },
        { label: 'followers', val: profileSettings.followersCount },
        { label: 'following', val: profileSettings.followingCount }
      ];
      const statsStartX = padding + 180;
      const statsSpacing = 220;

      stats.forEach((st, i) => {
        const sx = statsStartX + i * statsSpacing;
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.val, sx, padding + 95);
        ctx.fillStyle = '#6B7280';
        ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.fillText(st.label, sx, padding + 122);
      });
      ctx.textAlign = 'left';

      // Display Name & Bio
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(profileSettings.displayName, padding, padding + 185);

      ctx.fillStyle = '#4B5563';
      ctx.font = '15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(profileSettings.bio, padding, padding + 215);

      // Tab line (Posts vs Reels)
      ctx.strokeStyle = '#E5E7EB';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding, padding + 270);
      ctx.lineTo(canvas.width - padding, padding + 270);
      ctx.stroke();

      const tabCenter1 = padding + (canvas.width - padding * 2) * 0.25;
      const tabCenter2 = padding + (canvas.width - padding * 2) * 0.75;

      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';

      ctx.fillStyle = contentFormat === 'posts' ? '#111827' : '#9CA3AF';
      ctx.fillText('Posts', tabCenter1, padding + 258);
      if (contentFormat === 'posts') {
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(tabCenter1 - 40, padding + 270);
        ctx.lineTo(tabCenter1 + 40, padding + 270);
        ctx.stroke();
      }

      ctx.fillStyle = contentFormat === 'reels' ? '#111827' : '#9CA3AF';
      ctx.fillText('Reels', tabCenter2, padding + 258);
      if (contentFormat === 'reels') {
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(tabCenter2 - 40, padding + 270);
        ctx.lineTo(tabCenter2 + 40, padding + 270);
        ctx.stroke();
      }
      ctx.textAlign = 'left';

      // Draw grid slots
      let loaded = 0;
      activeSlots.forEach((slot, idx) => {
        const col = idx % colsInMockup;
        const row = Math.floor(idx / colsInMockup);
        const x = padding + col * (slotWidth + gap);
        const y = padding + headerAreaHeight + row * (slotHeight + gap);

        if (slot.objectUrl) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.src = slot.objectUrl;
          img.onload = () => {
            const imgAspect = img.width / img.height;
            const slotAspect = slotWidth / slotHeight;
            let sx = 0, sy = 0, sWidth = img.width, sHeight = img.height;

            if (imgAspect > slotAspect) {
              sWidth = img.height * slotAspect;
              sx = (img.width - sWidth) / 2;
            } else {
              sHeight = img.width / slotAspect;
              sy = (img.height - sHeight) / 2;
            }

            ctx.drawImage(img, sx, sy, sWidth, sHeight, x, y, slotWidth, slotHeight);
            loaded++;
            if (loaded === occupiedCount) triggerDownload('referency-instagram-mockup');
          };
        } else {
          ctx.fillStyle = '#F3F4F6';
          ctx.fillRect(x, y, slotWidth, slotHeight);
        }
      });
    }

    const triggerDownload = (prefix: string) => {
      const link = document.createElement('a');
      link.download = `${prefix}-${contentFormat}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      addToast({
        title: 'Export complete',
        description: `Downloaded ${viewMode === 'mockup' ? 'Mockup preview' : 'Grid only'} PNG.`,
        type: 'success'
      });
    };
  };

  const inspectedSlot = inspectSlotIndex !== null ? previewSlots.find(s => s.index === inspectSlotIndex) : null;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0C0E] pb-24 text-neutral-900 dark:text-neutral-50">
      <main className="site-container pt-8 sm:pt-10">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Tools</span>
          </Link>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Information, Controls & Settings */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
                Instagram Content Preview
              </h1>
            </div>

            {/* View Mode Toggle (Mockup Preview vs Grid Only) */}
            <div>
              <div className="flex items-center bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-full text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setViewMode('mockup')}
                  className={`flex-1 py-2 rounded-full transition-all text-center ${
                    viewMode === 'mockup'
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  Mockup Preview
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 py-2 rounded-full transition-all text-center ${
                    viewMode === 'grid'
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  Grid Only
                </button>
              </div>
            </div>

            {/* Determine Grid Slots Count Counter */}
            <div className="flex items-center justify-between p-3.5 rounded-[14px] border border-neutral-200/90 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
              <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                Grid Posts Count
              </span>

              <div className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-700 rounded-lg p-0.5">
                <button
                  type="button"
                  disabled={totalSlots <= 3}
                  onClick={() => setTotalSlots((prev) => Math.max(3, prev - 3))}
                  className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 disabled:opacity-25 disabled:cursor-not-allowed transition cursor-pointer"
                  aria-label="Decrease posts count"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="w-7 text-center text-xs font-bold text-neutral-900 dark:text-neutral-100 font-mono select-none">
                  {totalSlots}
                </span>
                <button
                  type="button"
                  disabled={totalSlots >= 18}
                  onClick={() => setTotalSlots((prev) => Math.min(18, prev + 3))}
                  className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 disabled:opacity-25 disabled:cursor-not-allowed transition cursor-pointer"
                  aria-label="Increase posts count"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons: 1 Row (Customize + Export PNG) */}
            <div className="flex items-center gap-2.5">
              {viewMode === 'mockup' && (
                <button
                  type="button"
                  onClick={() => {
                    setTempSettings(profileSettings);
                    setIsSettingsOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition shadow-xs cursor-pointer"
                >
                  <SettingsIcon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                  <span>Customize</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleExportPNG}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 hover:bg-neutral-800 px-4 py-2.5 text-xs font-semibold text-white transition shadow-xs cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export PNG</span>
              </button>

              {occupiedCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllSlots}
                  className="inline-flex items-center justify-center p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-rose-600 hover:text-rose-700 transition cursor-pointer"
                  title="Clear all posts"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Guide & Feature Hints Carousel */}
            <div className="pt-1">
              {(() => {
                const currentHint = GUIDE_HINTS[activeHintIndex];
                const HintIcon = currentHint.icon;

                return (
                  <div className="relative p-3.5 rounded-[14px] bg-neutral-50/70 dark:bg-neutral-900/30 border border-neutral-100 dark:border-neutral-800/80 transition-all">
                    <div className="flex items-start gap-3 min-h-[56px]">
                      <div className="p-2 rounded-lg bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 shrink-0 mt-0.5">
                        <HintIcon className="w-4 h-4" />
                      </div>
                      <div className="text-xs leading-relaxed flex-1">
                        <strong className="block text-neutral-900 dark:text-neutral-100 font-semibold mb-0.5">
                          {currentHint.title}
                        </strong>
                        <span className="text-neutral-500 dark:text-neutral-400">
                          {currentHint.desc}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Carousel Controls: Dots + Arrows */}
                    <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-neutral-200/60 dark:border-neutral-800/60">
                      {/* Dots Indicator */}
                      <div className="flex items-center gap-1.5">
                        {GUIDE_HINTS.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveHintIndex(i)}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              activeHintIndex === i
                                ? 'w-4 bg-neutral-950 dark:bg-white'
                                : 'w-1.5 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
                            }`}
                            aria-label={`Go to slide ${i + 1}`}
                          />
                        ))}
                      </div>

                      {/* Prev / Next Arrows */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setActiveHintIndex((prev) => (prev - 1 + GUIDE_HINTS.length) % GUIDE_HINTS.length)}
                          className="w-5 h-5 flex items-center justify-center rounded text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition cursor-pointer"
                          aria-label="Previous guide hint"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveHintIndex((prev) => (prev + 1) % GUIDE_HINTS.length)}
                          className="w-5 h-5 flex items-center justify-center rounded text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition cursor-pointer"
                          aria-label="Next guide hint"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

          </div>

          {/* Right Column: Preview (Mockup View or Grid Only) */}
          <div className="lg:col-span-7 flex justify-center">
            
            <div className={`w-full transition-all ${
              viewMode === 'mockup'
                ? 'max-w-[430px] rounded-[24px] border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3.5 sm:p-4 shadow-sm'
                : 'max-w-2xl rounded-[16px] border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 sm:p-6'
            }`}>

              {/* MOCKUP VIEW HEADER */}
              {viewMode === 'mockup' ? (
                <div>
                  {/* Account Top Bar with Referency Watermark replacing three dots */}
                  <div className="flex items-center justify-between pb-3 pt-1 px-1">
                    <div className="flex items-center gap-1.5 font-bold text-sm tracking-tight text-neutral-900 dark:text-neutral-100">
                      <span>{profileSettings.username}</span>
                      {profileSettings.isVerified && (
                        <InstagramVerifiedBadge className="w-4 h-4 shrink-0" />
                      )}
                    </div>
                    
                    {/* Referency Watermark Logo on Top-Right */}
                    <div className="flex items-center gap-1" title="Referency Watermark">
                      <img src={iconColor} alt="Referency" className="w-4 h-4 object-contain" />
                    </div>
                  </div>

                  {/* Profile Stats Row */}
                  <div className="flex items-center justify-between gap-4 py-2 px-1">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600">
                        <div className="w-full h-full rounded-full bg-white dark:bg-neutral-900 p-[2px] flex items-center justify-center overflow-hidden">
                          {profileSettings.avatarUrl ? (
                            <img src={profileSettings.avatarUrl} alt="Avatar" className="w-full h-full object-cover rounded-full" />
                          ) : (
                            <img src={iconColor} alt="Profile" className="w-7 h-7 object-contain" />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 justify-around text-center">
                      <div>
                        <span className="block font-bold text-sm text-neutral-900 dark:text-neutral-100">{profileSettings.postsCount}</span>
                        <span className="block text-[11px] text-neutral-500">posts</span>
                      </div>
                      <div>
                        <span className="block font-bold text-sm text-neutral-900 dark:text-neutral-100">{profileSettings.followersCount}</span>
                        <span className="block text-[11px] text-neutral-500">followers</span>
                      </div>
                      <div>
                        <span className="block font-bold text-sm text-neutral-900 dark:text-neutral-100">{profileSettings.followingCount}</span>
                        <span className="block text-[11px] text-neutral-500">following</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio Details */}
                  <div className="mt-2 px-1 text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed">
                    <span className="font-semibold block">{profileSettings.displayName}</span>
                    <span className="text-neutral-500 dark:text-neutral-400 block text-[11px] whitespace-pre-line">
                      {profileSettings.bio}
                    </span>
                  </div>

                  {/* Format Switcher Tabs: Pure 'Posts' and 'Reels' wording */}
                  <div className="flex border-b border-neutral-100 dark:border-neutral-800 mt-4 mb-2">
                    <button
                      type="button"
                      onClick={() => setContentFormat('posts')}
                      aria-label="Posts format (3:4 ratio)"
                      className={`flex-1 pb-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold transition ${
                        contentFormat === 'posts'
                          ? 'border-b-2 border-neutral-900 dark:border-white text-neutral-950 dark:text-white'
                          : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                      }`}
                    >
                      <GridIcon className="w-4 h-4" />
                      <span>Posts</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setContentFormat('reels')}
                      aria-label="Reels format (9:16 ratio)"
                      className={`flex-1 pb-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold transition ${
                        contentFormat === 'reels'
                          ? 'border-b-2 border-neutral-900 dark:border-white text-neutral-950 dark:text-white'
                          : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                      }`}
                    >
                      <ReelsIcon className="w-4 h-4" />
                      <span>Reels</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* GRID ONLY HEADER WITH WATERMARK TOP-RIGHT */
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100 dark:border-neutral-800">
                  {/* Format Switcher Tabs in Grid Mode */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setContentFormat('posts')}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                        contentFormat === 'posts'
                          ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                          : 'text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      Posts
                    </button>
                    <button
                      type="button"
                      onClick={() => setContentFormat('reels')}
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                        contentFormat === 'reels'
                          ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                          : 'text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      Reels
                    </button>
                  </div>

                  {/* Referency Watermark in Grid Version Top-Right (Icon only) */}
                  <div className="flex items-center opacity-85" title="Referency">
                    <img src={iconColor} alt="Referency" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
                  </div>
                </div>
              )}

              {/* 3-Column Grid Preview */}
              <div className={`grid grid-cols-3 ${viewMode === 'mockup' ? 'gap-[2px]' : 'gap-2 sm:gap-3'}`}>
                {activeSlots.map((slot) => {
                  const isOccupied = !!slot.objectUrl;
                  const isDragging = draggedSlotIndex === slot.index;
                  const isDragOver = dragOverSlotIndex === slot.index;

                  return (
                    <div
                      key={slot.index}
                      draggable={isOccupied}
                      onDragStart={() => handleDragStart(slot.index)}
                      onDragOver={(e) => handleDragOver(e, slot.index)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, slot.index)}
                      className={`relative group overflow-hidden transition-all duration-150 select-none ${
                        contentFormat === 'posts' ? 'aspect-[3/4]' : 'aspect-[9/16]'
                      } ${
                        viewMode === 'mockup' ? 'rounded-none' : 'rounded-[8px]'
                      } ${
                        isOccupied ? 'bg-neutral-900' : 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-750'
                      } ${
                        isDragging ? 'opacity-40 scale-95' : ''
                      } ${
                        isDragOver ? 'ring-2 ring-neutral-950 dark:ring-white z-10' : ''
                      }`}
                    >
                      {isOccupied ? (
                        <>
                          <img
                            src={slot.objectUrl}
                            alt={`Post ${slot.index + 1}`}
                            className="w-full h-full object-cover object-center pointer-events-none"
                          />

                          {/* Subtle Position Index Badge */}
                          <div className="absolute top-1.5 left-1.5 pointer-events-none">
                            <span className="px-1.5 py-0.5 rounded bg-neutral-950/70 backdrop-blur-xs text-[10px] font-semibold text-white">
                              #{slot.index + 1}
                            </span>
                          </div>

                          {/* Hover Action Overlay */}
                          <div className="absolute inset-0 bg-neutral-950/65 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity flex flex-col justify-between p-2">
                            <div className="flex items-center justify-between text-white">
                              <span className="text-[11px] font-semibold">#{slot.index + 1}</span>
                              <button
                                type="button"
                                onClick={() => setInspectSlotIndex(slot.index)}
                                className="p-1 rounded-full bg-white/20 hover:bg-white/40 text-white transition"
                                title="Inspect framing"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-center text-white/90 text-[10px] font-medium tracking-tight">
                              <span>Drag to swap</span>
                            </div>

                            <div className="flex items-center justify-between gap-1">
                              <label className="cursor-pointer p-1.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition">
                                <RefreshCw className="w-3.5 h-3.5" />
                                <input
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp"
                                  className="hidden"
                                  onChange={(e) => handleFileUpload(e, slot.index)}
                                />
                              </label>

                              <button
                                type="button"
                                onClick={() => handleDeleteSlot(slot.index)}
                                className="p-1.5 rounded-full bg-rose-500/80 hover:bg-rose-600 text-white transition"
                                title="Delete post"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </>
                      ) : (
                        <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center p-2 text-center transition group/slot">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white dark:bg-neutral-700 flex items-center justify-center text-neutral-400 group-hover/slot:text-neutral-900 dark:group-hover/slot:text-white group-hover/slot:scale-105 transition shadow-xs">
                            <Plus className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-semibold text-neutral-400 group-hover/slot:text-neutral-700 dark:group-hover/slot:text-neutral-300 mt-1.5">
                            #{slot.index + 1}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e, slot.index)}
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

      </main>

      {/* Customize Mockup Profile Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/65 backdrop-blur-sm transition-opacity"
            onClick={closeSettings}
            aria-hidden="true"
          />

          <div
            ref={settingsDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mockup-settings-title"
            className="relative w-full max-w-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] p-6 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h3 id="mockup-settings-title" className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Customize Mockup Profile
              </h3>
              <button
                type="button"
                onClick={closeSettings}
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setProfileSettings(tempSettings);
                setIsSettingsOpen(false);
                addToast({
                  title: 'Mockup updated',
                  description: 'Profile settings applied successfully.',
                  type: 'success'
                });
              }}
              className="mt-4 space-y-4"
            >
              {/* Profile Photo */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Profile Photo
                </label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 shrink-0">
                    {tempSettings.avatarUrl ? (
                      <img src={tempSettings.avatarUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <img src={iconColor} alt="Default" className="w-6 h-6 object-contain" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition">
                      <ImageAddIcon className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={handleAvatarUpload}
                      />
                    </label>
                    {tempSettings.avatarUrl && (
                      <button
                        type="button"
                        onClick={() => setTempSettings((prev) => ({ ...prev, avatarUrl: '' }))}
                        className="px-3 py-1.5 text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition"
                      >
                        Reset Default
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Username & Blue Check */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={tempSettings.username}
                    onChange={(e) => setTempSettings((prev) => ({ ...prev, username: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    placeholder="e.g. referency.preview"
                    required
                  />
                </div>

                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer py-2">
                    <input
                      type="checkbox"
                      checked={tempSettings.isVerified}
                      onChange={(e) => setTempSettings((prev) => ({ ...prev, isVerified: e.target.checked }))}
                      className="rounded border-neutral-300 text-neutral-950 focus:ring-neutral-950"
                    />
                    <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                      <span>Blue Check (Verified)</span>
                      <InstagramVerifiedBadge className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </label>
                </div>
              </div>

              {/* Display Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={tempSettings.displayName}
                  onChange={(e) => setTempSettings((prev) => ({ ...prev, displayName: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                  placeholder="e.g. Referency Design & Visual Inspo"
                  required
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Bio Description
                </label>
                <textarea
                  rows={2}
                  value={tempSettings.bio}
                  onChange={(e) => setTempSettings((prev) => ({ ...prev, bio: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                  placeholder="Write a bio description..."
                />
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Posts
                  </label>
                  <input
                    type="text"
                    value={tempSettings.postsCount}
                    onChange={(e) => setTempSettings((prev) => ({ ...prev, postsCount: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    placeholder="12"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Followers
                  </label>
                  <input
                    type="text"
                    value={tempSettings.followersCount}
                    onChange={(e) => setTempSettings((prev) => ({ ...prev, followersCount: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    placeholder="14.2K"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Following
                  </label>
                  <input
                    type="text"
                    value={tempSettings.followingCount}
                    onChange={(e) => setTempSettings((prev) => ({ ...prev, followingCount: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    placeholder="420"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={closeSettings}
                  className="px-4 py-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 rounded-full transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="hover-fill-dark px-5 py-2 text-xs font-semibold rounded-full bg-neutral-950 hover:bg-neutral-800 text-white transition shadow-xs"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Framing Dialog */}
      {inspectedSlot && inspectedSlot.objectUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/65 backdrop-blur-sm"
            onClick={closeInspect}
            aria-hidden="true"
          />

          <div
            ref={inspectDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="feed-inspect-title"
            className="relative w-full max-w-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] p-6 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h3 id="feed-inspect-title" className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Slot #{inspectedSlot.index + 1} Framing Inspector
              </h3>
              <button
                type="button"
                onClick={closeInspect}
                aria-label="Close framing inspector"
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-5 flex justify-center">
              <div className={`relative overflow-hidden rounded-[8px] border border-neutral-200 dark:border-neutral-700 ${
                contentFormat === 'posts' ? 'aspect-[3/4] w-52' : 'aspect-[9/16] w-48'
              }`}>
                <img
                  src={inspectedSlot.objectUrl}
                  alt={`Slot ${inspectedSlot.index + 1} framing preview`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <div className="flex justify-between">
                <span>Active Format:</span>
                <strong className="text-neutral-900 dark:text-neutral-100">
                  {contentFormat === 'posts' ? 'Posts (3:4)' : 'Reels (9:16)'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Slot Framing:</span>
                <strong className="text-neutral-900 dark:text-neutral-100">Center Cover Crop</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={closeInspect}
              className="hover-fill-dark mt-5 w-full py-2.5 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold rounded-full transition"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
