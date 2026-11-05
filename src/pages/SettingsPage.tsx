import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../lib/utils';
import { 
  RiLogoutBoxRLine as LogOut, 
  RiCloseLine as X
} from '@remixicon/react';
import iconColor from '../../image/ICONLOGO_COLOR.png';

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'security', label: 'Security' },
] as const;

type SettingsTab = typeof TABS[number]['id'];

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    userRole, 
    userProfile, 
    updateUserProfile, 
    logoutUser, 
    openAuthModal, 
    addToast 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  
  // Profile Form state
  const [name, setName] = useState(userProfile.name);
  const [handle, setHandle] = useState(userProfile.handle);

  // Modals state
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // Change Email Form state
  const [newEmail, setNewEmail] = useState('');

  // Change Password Form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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
    updateUserProfile({ name, handle });
    addToast({
      title: 'Profile updated',
      description: 'Your changes have been saved.',
      type: 'success'
    });
  };

  const handleChangeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newEmail.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === userProfile.email.toLowerCase()) {
      addToast({
        title: 'No change',
        description: 'New email is identical to current email.',
        type: 'warning'
      });
      return;
    }

    updateUserProfile({ email: trimmed });
    setNewEmail('');
    setIsEmailModalOpen(false);
    addToast({
      title: 'Email updated',
      description: `Account email changed to ${trimmed}.`,
      type: 'success'
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      addToast({
        title: 'Error',
        description: 'Please enter your current password.',
        type: 'error'
      });
      return;
    }

    if (newPassword.length < 6) {
      addToast({
        title: 'Password too short',
        description: 'New password must be at least 6 characters.',
        type: 'error'
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      addToast({
        title: 'Passwords do not match',
        description: 'New password and confirmation must match.',
        type: 'error'
      });
      return;
    }

    // Reset password fields and close modal
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsPasswordModalOpen(false);

    addToast({
      title: 'Password changed',
      description: 'Your password has been updated successfully.',
      type: 'success'
    });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950 pb-28">
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        
        {/* Header - Clean, No AI-slop Description */}
        <header className="pb-6 border-b border-neutral-100">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
            Account Settings
          </h1>
        </header>

        {/* Minimalist Segmented Pill Navigation */}
        <div className="mt-6 flex items-center gap-1 bg-neutral-100 p-1 rounded-xl text-xs sm:text-sm max-w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-1.5 rounded-lg font-medium transition cursor-pointer select-none",
                activeTab === tab.id
                  ? "bg-white text-neutral-950 shadow-xs font-semibold"
                  : "text-neutral-500 hover:text-neutral-950"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Profile */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="mt-8 space-y-6">
            
            {/* User Avatar & Info */}
            <div className="flex items-center gap-4">
              {userProfile.avatar ? (
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-14 h-14 rounded-full object-cover border border-neutral-200"
                />
              ) : (
                <div className="flex w-14 h-14 items-center justify-center rounded-full bg-neutral-100 p-3 border border-neutral-200">
                  <img
                    src={iconColor}
                    alt="Referency"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-950 truncate">
                  {userProfile.name}
                </p>
                <p className="text-xs text-neutral-400 font-mono truncate">
                  {userProfile.email}
                </p>
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-neutral-800">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full h-10 px-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-neutral-800">
                  Handle / Username
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 text-xs">@</span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    required
                    className="w-full h-10 pl-8 pr-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold rounded-full transition shadow-xs cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Security */}
        {activeTab === 'security' && (
          <div className="mt-8 space-y-4">
            
            {/* Email Row */}
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-neutral-200">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-neutral-900">Email Address</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-500 font-mono">
                  {userProfile.email}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsEmailModalOpen(true)}
                className="px-3.5 py-1.5 text-xs font-medium text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition cursor-pointer"
              >
                Change Email
              </button>
            </div>

            {/* Password Row */}
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-neutral-200">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-neutral-900">Password</span>
                <p className="text-xs text-neutral-400 font-mono tracking-widest">
                  ••••••••••••
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPasswordModalOpen(true)}
                className="px-3.5 py-1.5 text-xs font-medium text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition cursor-pointer"
              >
                Change Password
              </button>
            </div>

            {/* Session & Sign Out */}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
              <span className="text-xs text-neutral-400">
                Logged in as <strong className="text-neutral-700 font-medium">{userProfile.email}</strong>
              </span>

              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  navigate('/discover');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 transition cursor-pointer px-3 py-1.5 rounded-lg hover:bg-rose-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        )}

      </main>

      {/* Change Email Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => {
              setIsEmailModalOpen(false);
              setNewEmail('');
            }}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md bg-white border border-neutral-200 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="text-base font-bold text-neutral-950">Change Email</h3>
              <button
                type="button"
                onClick={() => {
                  setIsEmailModalOpen(false);
                  setNewEmail('');
                }}
                className="p-1 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleChangeEmail} className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-600">
                  Current Email
                </label>
                <input
                  type="email"
                  disabled
                  value={userProfile.email}
                  className="w-full h-10 px-3.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-500 cursor-not-allowed select-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-800">
                  New Email
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Enter new email address"
                  required
                  autoFocus
                  className="w-full h-10 px-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEmailModalOpen(false);
                    setNewEmail('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newEmail.trim()}
                  className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-full transition shadow-xs cursor-pointer"
                >
                  Save Email
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => {
              setIsPasswordModalOpen(false);
              setCurrentPassword('');
              setNewPassword('');
              setConfirmPassword('');
            }}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md bg-white border border-neutral-200 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="text-base font-bold text-neutral-950">Change Password</h3>
              <button
                type="button"
                onClick={() => {
                  setIsPasswordModalOpen(false);
                  setCurrentPassword('');
                  setNewPassword('');
                  setConfirmPassword('');
                }}
                className="p-1 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-800">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoFocus
                  className="w-full h-10 px-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-800">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  required
                  className="w-full h-10 px-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-neutral-800">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  required
                  className="w-full h-10 px-3.5 bg-white border border-neutral-200 rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 transition"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPasswordModalOpen(false);
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!currentPassword || !newPassword || !confirmPassword}
                  className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-full transition shadow-xs cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
