import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  RiArrowLeftLine, 
  RiUploadCloudLine, 
  RiAddLine, 
  RiBuilding4Line, 
  RiCheckLine 
} from '@remixicon/react';

export const AdminBrandCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { adminCategories: categories, addAdminCategory: addCategory, addBrand, addToast } = useAppStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] || 'Skincare & Beauty');
  const [isAddingNewCategory, setIsAddingNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  const [logoMode, setLogoMode] = useState<'upload' | 'url'>('upload');
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [logoUrlInput, setLogoUrlInput] = useState('');
  const logoBg = '#0F172A';
  const logoTextColor = '#FFFFFF';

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

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setLogoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyLogoUrl = () => {
    if (logoUrlInput.trim()) {
      setLogoPreview(logoUrlInput.trim());
    }
  };

  const getWordCount = (str: string) => {
    const trimmed = str.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  };

  const handleSave = (submitForReview: boolean) => {
    if (!name.trim()) {
      addToast({
        title: 'Brand Name is Required',
        type: 'warning'
      });
      return;
    }

    if (getWordCount(description) > 25) {
      addToast({
        title: 'Description Too Long',
        description: 'Brand description cannot exceed 25 words.',
        type: 'warning'
      });
      return;
    }

    let finalCategory = selectedCategory;
    if (isAddingNewCategory) {
      if (!newCategoryName.trim()) {
        addToast({
          title: 'New Category Name is Required',
          type: 'warning'
        });
        return;
      }
      addCategory(newCategoryName.trim());
      finalCategory = newCategoryName.trim();
    }

    const initials = name.trim().slice(0, 2).toUpperCase();

    const created = addBrand({
      name: name.trim(),
      description: description.trim(),
      category: finalCategory,
      logoUrl: logoPreview || undefined,
      logoText: initials,
      logoBg,
      logoTextColor
    }, submitForReview);

    navigate(`/internal/brands/${created.id}`);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      
      {/* Back Link */}
      <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs text-neutral-600">
        <Link to="/internal/brands" className="gap-1.5">
          <RiArrowLeftLine className="w-4 h-4" />
          <span>Back to Content Management</span>
        </Link>
      </Button>

      {/* Form Card */}
      <Card>
        <CardHeader className="pb-3 border-b border-neutral-100">
          <CardTitle className="text-sm font-bold">Add New Brand</CardTitle>
        </CardHeader>

        <CardContent className="pt-4 space-y-4">
          
          {/* Logo Brand */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-neutral-700">Brand Logo</label>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200">
              <div className="relative shrink-0">
                <div 
                  className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center font-bold text-xs border border-neutral-200 p-1.5 bg-white shadow-xs"
                  style={{ backgroundColor: logoBg, color: logoTextColor }}
                >
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Logo Preview"
                      className="w-full h-full object-contain"
                    />
                  ) : name.trim() ? (
                    name.trim().slice(0, 2).toUpperCase()
                  ) : (
                    <RiBuilding4Line className="w-5 h-5 opacity-60" />
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant={logoMode === 'upload' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLogoMode('upload')}
                    className="h-6 text-[11px] px-2.5"
                  >
                    Upload File
                  </Button>
                  <Button
                    type="button"
                    variant={logoMode === 'url' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLogoMode('url')}
                    className="h-6 text-[11px] px-2.5"
                  >
                    Image URL
                  </Button>
                </div>

                {logoMode === 'upload' ? (
                  <label className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-dashed border-neutral-300 hover:border-neutral-400 bg-white cursor-pointer text-xs text-neutral-600 transition">
                    <RiUploadCloudLine className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Choose image file</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex gap-1.5">
                    <Input
                      type="url"
                      value={logoUrlInput}
                      onChange={(e) => setLogoUrlInput(e.target.value)}
                      placeholder="https://..."
                      className="h-7 text-xs"
                    />
                    <Button type="button" size="sm" onClick={handleApplyLogoUrl} className="h-7 text-xs shrink-0">
                      Apply
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-neutral-700">Brand Name *</label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Acme Studio, Fore Coffee"
              className="h-8 text-xs"
            />
          </div>

          {/* Brand Description (max 25 words) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-neutral-700">Brand Description</label>
              <span className={`text-[10px] ${
                getWordCount(description) > 25 ? 'text-rose-500 font-bold' : 'text-neutral-400'
              }`}>
                {getWordCount(description)} / 25 words
              </span>
            </div>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of the brand (max 25 words)..."
              className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-neutral-900 focus:outline-none focus:ring-1 resize-none ${
                getWordCount(description) > 25
                  ? 'border-rose-400 focus:ring-rose-400'
                  : 'border-neutral-200 focus:ring-neutral-400'
              }`}
            />
            {getWordCount(description) > 25 && (
              <p className="text-[10px] text-rose-500">Brand description exceeds maximum limit of 25 words.</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-neutral-700">Category *</label>
            {!isAddingNewCategory ? (
              <div className="space-y-1.5">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-800 font-medium focus:outline-none focus:ring-1 focus:ring-neutral-400"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsAddingNewCategory(true)}
                  className="h-6 px-1 text-[11px] text-neutral-600 hover:text-neutral-900 gap-1"
                >
                  <RiAddLine className="w-3 h-3" />
                  <span>Add New Category</span>
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="New category name..."
                  className="h-8 text-xs"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddingNewCategory(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
              </div>
            )}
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