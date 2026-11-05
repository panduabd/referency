import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { ReferenceFormat } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  RiArrowLeftLine, 
  RiUploadCloudLine, 
  RiLinkM, 
  RiCheckLine, 
  RiAlertLine 
} from '@remixicon/react';

export const AdminBrandAddManualPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { adminBrands: brands, addManualReference, addToast } = useAppStore();

  const brand = brands.find(b => b.id === id || b.name.toLowerCase() === id?.toLowerCase());

  // Form states
  const [imageMode, setImageMode] = useState<'upload' | 'url'>('upload');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageError, setImageError] = useState(false);

  const [contentType, setContentType] = useState<'Grid' | 'Vertical'>('Grid');
  const [format, setFormat] = useState<ReferenceFormat>('Single Post');
  const [title, setTitle] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [styleTags, setStyleTags] = useState('Minimalist, Clean Typography');

  if (!brand) {
    return (
      <div className="p-8 text-center text-xs text-neutral-500">
        Brand not found.
      </div>
    );
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      addToast({
        title: 'Unsupported File Format',
        type: 'warning'
      });
      return;
    }

    setImageError(false);
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    if (imageUrlInput.trim()) {
      setImageError(false);
      setImagePreview(imageUrlInput.trim());
    }
  };

  const handleSave = (submitForReview: boolean) => {
    if (!imagePreview) {
      addToast({
        title: 'Reference Image is Required',
        type: 'warning'
      });
      return;
    }

    if (imageError) {
      addToast({
        title: 'Image Failed to Load',
        type: 'error'
      });
      return;
    }

    if (!title.trim()) {
      addToast({
        title: 'Reference Title is Required',
        type: 'warning'
      });
      return;
    }

    const tags = styleTags.split(',').map(s => s.trim()).filter(Boolean);

    addManualReference({
      brandId: brand.id!,
      title: title.trim(),
      contentType,
      format,
      image: imagePreview,
      sourceUrl: sourceUrl.trim() || undefined,
      submitForReview,
      styles: tags
    });

    navigate(`/internal/brands/${brand.id}`);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      
      {/* Back Link */}
      <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs text-neutral-600">
        <Link to={`/internal/brands/${brand.id}`} className="gap-1.5">
          <RiArrowLeftLine className="w-4 h-4" />
          <span>Back to {brand.name}</span>
        </Link>
      </Button>

      {/* Main Card */}
      <Card>
        <CardHeader className="pb-3 border-b border-neutral-100">
          <CardTitle className="text-sm font-bold">Add Reference Manually: {brand.name}</CardTitle>
        </CardHeader>

        <CardContent className="pt-4 space-y-4">
          
          {/* Image Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-neutral-700">Reference Image</label>
            
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant={imageMode === 'upload' ? 'default' : 'outline'}
                size="sm"
                onClick={() => { setImageMode('upload'); setImageError(false); }}
                className="h-7 text-xs"
              >
                Upload File
              </Button>
              <Button
                type="button"
                variant={imageMode === 'url' ? 'default' : 'outline'}
                size="sm"
                onClick={() => { setImageMode('url'); setImageError(false); }}
                className="h-7 text-xs"
              >
                Image URL
              </Button>
            </div>

            {imageMode === 'upload' ? (
              <label className="flex flex-col items-center justify-center p-6 rounded-lg border-2 border-dashed border-neutral-200 hover:border-neutral-400 bg-neutral-50/50 hover:bg-neutral-50 cursor-pointer transition text-center">
                <RiUploadCloudLine className="w-6 h-6 text-neutral-400 mb-1" />
                <span className="text-xs font-medium text-neutral-700">Choose image file</span>
                <span className="text-[10px] text-neutral-400 mt-0.5">JPG, PNG, WebP</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="flex gap-2">
                <Input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="https://..."
                  className="h-8 text-xs"
                />
                <Button type="button" size="sm" onClick={handleApplyUrl} className="h-8 text-xs shrink-0">
                  Apply
                </Button>
              </div>
            )}

            {imagePreview && (
              <div className="mt-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-neutral-600">Preview</span>
                  <button
                    type="button"
                    onClick={() => { setImagePreview(''); setImageUrlInput(''); }}
                    className="text-[10px] text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
                <div className="max-h-60 overflow-hidden rounded bg-neutral-900 flex items-center justify-center">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-60 w-auto object-contain"
                    onError={() => setImageError(true)}
                  />
                </div>
                {imageError && (
                  <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                    <RiAlertLine className="w-3.5 h-3.5" />
                    <span>Failed to load image.</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Format & Content Type */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-neutral-700">Content Type</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setContentType('Grid'); setFormat('Single Post'); }}
                className={`p-2.5 rounded-lg border text-left transition cursor-pointer ${
                  contentType === 'Grid'
                    ? 'border-neutral-900 bg-neutral-50 font-semibold text-neutral-900'
                    : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                }`}
              >
                <div className="text-xs">Grid Posts</div>
                <div className="text-[10px] text-neutral-400 font-normal">Format 1:1 or 4:5 Feed Post</div>
              </button>

              <button
                type="button"
                onClick={() => { setContentType('Vertical'); setFormat('Story'); }}
                className={`p-2.5 rounded-lg border text-left transition cursor-pointer ${
                  contentType === 'Vertical'
                    ? 'border-neutral-900 bg-neutral-50 font-semibold text-neutral-900'
                    : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                }`}
              >
                <div className="text-xs">Vertical Stories</div>
                <div className="text-[10px] text-neutral-400 font-normal">Format 9:16 Vertical Story</div>
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-neutral-700">Reference Title</label>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Modern Typography & Motion Showcase"
              className="h-8 text-xs"
            />
          </div>

          {/* Source URL */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-neutral-700">Source URL (Optional)</label>
            <div className="relative">
              <RiLinkM className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <Input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://instagram.com/..."
                className="pl-8 h-8 text-xs"
              />
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-neutral-700">Design Style / Tags</label>
            <Input
              type="text"
              value={styleTags}
              onChange={(e) => setStyleTags(e.target.value)}
              placeholder="Minimalist, Editorial, Clean"
              className="h-8 text-xs"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-neutral-100 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleSave(false)}
              className="h-8 text-xs"
            >
              Save Draft
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => handleSave(true)}
              className="h-8 text-xs gap-1.5"
            >
              <RiCheckLine className="w-3.5 h-3.5" />
              <span>Submit for Review</span>
            </Button>
          </div>

        </CardContent>
      </Card>

    </div>
  );
};