import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { User, ColorsSwatch as Palette, Shield as ShieldCheck, Sun, Moon, Laptop, Download, Logout as LogOut, Mail } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    userRole, 
    userProfile, 
    updateUserProfile, 
    theme, 
    setTheme, 
    logoutUser, 
    openAuthModal, 
    addToast 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'account'>('profile');
  
  // Profile Form state
  const [name, setName] = useState(userProfile.name);
  const [handle, setHandle] = useState(userProfile.handle);
  const [bio, setBio] = useState(userProfile.bio || '');

  // Route guard
  useEffect(() => {
    if (userRole === 'Guest') {
      navigate('/discover');
      openAuthModal('Sign in required to access settings');
    }
  }, [userRole, navigate, openAuthModal]);

  if (userRole === 'Guest') return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, handle, bio });
    addToast({
      title: 'Profile updated',
      description: 'Your changes have been saved to your local profile.',
      type: 'success'
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] pb-24">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8">
        
        <div className="pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            Account Settings
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Manage your personal profile, theme preferences, and security.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mt-6 border-b border-neutral-200 dark:border-neutral-800 pb-px">
          <Button03
            variant="unstyled"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition ${
              activeTab === 'profile'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
            }`}
          >
            <User className="w-4 h-4 mr-1.5" />
            <span>Profile</span>
          </Button03>

          <Button03
            variant="unstyled"
            onClick={() => setActiveTab('preferences')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition ${
              activeTab === 'preferences'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
            }`}
          >
            <Palette className="w-4 h-4 mr-1.5" />
            <span>Preferences & Theme</span>
          </Button03>

          <Button03
            variant="unstyled"
            onClick={() => setActiveTab('account')}
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition ${
              activeTab === 'account'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            <span>Passwordless Security</span>
          </Button03>
        </div>

        {/* Tab 1: Profile */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="mt-8 space-y-6">
            <div className="flex items-center gap-5">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-neutral-300 dark:border-neutral-700 shadow-sm"
              />
              <div>
                <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                  {userProfile.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {userProfile.email}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Handle / Username
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">@</span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    required
                    className="w-full pl-8 pr-3.5 py-2.5 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 text-neutral-900 dark:text-neutral-100"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Product designer, visual curator..."
                className="w-full px-3.5 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 text-neutral-900 dark:text-neutral-100"
              />
            </div>

            <div className="pt-2">
              <Button03
                type="submit"
                variant="primary"
                size="md"
              >
                Save Changes
              </Button03>
            </div>
          </form>
        )}

        {/* Tab 2: Preferences & Theme */}
        {activeTab === 'preferences' && (
          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1">
                Appearance Theme
              </h3>
              <p className="text-xs text-neutral-500 mb-4">
                Choose how Referency looks for you. System mode automatically matches your device.
              </p>

              <div className="grid grid-cols-3 gap-3 max-w-md">
                <Button03
                  type="button"
                  onClick={() => setTheme('light')}
                  variant={theme === 'light' ? 'selected' : 'secondary'}
                  size="unstyled"
                  className={`flex flex-col items-center gap-2 p-4 text-center transition ${
                    theme === 'light'
                      ? 'font-semibold'
                      : ''
                  }`}
                >
                  <Sun className="w-5 h-5" />
                  <span className="text-xs">Light</span>
                </Button03>

                <Button03
                  type="button"
                  onClick={() => setTheme('dark')}
                  variant={theme === 'dark' ? 'selected' : 'secondary'}
                  size="unstyled"
                  className={`flex flex-col items-center gap-2 p-4 text-center transition ${
                    theme === 'dark'
                      ? 'font-semibold'
                      : ''
                  }`}
                >
                  <Moon className="w-5 h-5" />
                  <span className="text-xs">Dark</span>
                </Button03>

                <Button03
                  type="button"
                  onClick={() => setTheme('system')}
                  variant={theme === 'system' ? 'selected' : 'secondary'}
                  size="unstyled"
                  className={`flex flex-col items-center gap-2 p-4 text-center transition ${
                    theme === 'system'
                      ? 'font-semibold'
                      : ''
                  }`}
                >
                  <Laptop className="w-5 h-5" />
                  <span className="text-xs">System</span>
                </Button03>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Passwordless Security */}
        {activeTab === 'account' && (
          <div className="mt-8 space-y-6">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-100">
                    Passwordless Authentication Active
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5 leading-relaxed">
                    Referency does not use or store passwords. You sign in exclusively via authenticated Google OAuth or 6-digit email magic codes.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3.5 bg-white dark:bg-neutral-850 rounded-xl border border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-neutral-400" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {userProfile.email}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Primary verified magic link destination
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                  Verified
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <Button03
                onClick={() => {
                  addToast({
                    title: 'Data export prepared',
                    description: 'Download link has been dispatched to your email.',
                    type: 'info'
                  });
                }}
                variant="link"
                size="sm"
                className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 py-2"
              >
                <Download className="w-4 h-4" />
                <span>Export My References JSON</span>
              </Button03>

              <Button03
                onClick={() => {
                  logoutUser();
                  navigate('/discover');
                }}
                variant="link"
                size="sm"
                className="flex items-center gap-2 text-xs font-semibold text-rose-600 hover:text-rose-700 py-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out Everywhere</span>
              </Button03>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
