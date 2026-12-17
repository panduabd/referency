import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { IntroLoadingScreen, shouldShowIntroLoadingScreen } from './components/IntroLoadingScreen';
import { DiscoverPage } from './pages/DiscoverPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { FeedPreviewPage } from './pages/FeedPreviewPage';
import { ToolsPage } from './pages/ToolsPage';
import { ReferenceDetailPage } from './pages/ReferenceDetailPage';
import { SettingsPage } from './pages/SettingsPage';
import { PocBencmaPage } from './pages/PocBencmaPage';

// Admin Pages (PRD Referency Admin Prototype)
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminBrandListPage } from './pages/admin/AdminBrandListPage';
import { AdminBrandCreatePage } from './pages/admin/AdminBrandCreatePage';
import { AdminBrandDetailPage } from './pages/admin/AdminBrandDetailPage';
import { AdminBrandSyncPage } from './pages/admin/AdminBrandSyncPage';
import { AdminBrandAddManualPage } from './pages/admin/AdminBrandAddManualPage';
import { AdminTeamPage } from './pages/admin/AdminTeamPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';

import { AuthModal } from './components/AuthModal';
import { SaveToCollectionModal } from './components/SaveToCollectionModal';
import { ToastContainer } from './components/ToastContainer';
import { useAppStore } from './store/useAppStore';

const AdminIndexRedirect: React.FC = () => {
  const { adminSession } = useAppStore();
  if (adminSession?.role === 'Super Admin') {
    return <Navigate to="/internal/dashboard" replace />;
  }
  return <Navigate to="/internal/brands" replace />;
};

export const App: React.FC = () => {
  const location = useLocation();
  const isAdminOrInternalRoute = 
    location.pathname.startsWith('/admin') || 
    location.pathname.startsWith('/internal') ||
    location.pathname.startsWith('/poc');
  const isLandingRoute = location.pathname === '/' || location.pathname === '/discover';

  const [isIntroBlocking, setIsIntroBlocking] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    if (path !== '/' && path !== '/discover') return false;
    return shouldShowIntroLoadingScreen();
  });

  return (
    <div className={`min-h-screen bg-white text-neutral-950 flex flex-col font-sans ${isAdminOrInternalRoute ? '' : 'public-app'}`}>
      {isLandingRoute && (
        <IntroLoadingScreen onRevealStart={() => setIsIntroBlocking(false)} />
      )}

      <div
        className={`flex flex-1 flex-col transition-opacity duration-500 ${
          isLandingRoute && isIntroBlocking ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'
        }`}
      >
        {/* Show Main Public Navbar only on non-admin routes */}
        {!isAdminOrInternalRoute && <Navbar />}

        <div className="flex-1">
          <Routes>
            {/* User Dashboard is the entry point (Mobbin style) */}
            <Route path="/" element={<DiscoverPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/preview" element={<FeedPreviewPage />} />
            <Route path="/references/:id" element={<ReferenceDetailPage />} />
            <Route path="/saved" element={<CollectionsPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/:id" element={<CollectionDetailPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            {/* Static Data POC Page (Bencma Scrape Dataset) */}
            <Route path="/poc" element={<Navigate to="/poc/bencma" replace />} />
            <Route path="/poc/bencma" element={<PocBencmaPage />} />

            {/* Admin Authentication */}
            <Route path="/internal/login" element={<AdminLoginPage />} />
            <Route path="/admin/login" element={<Navigate to="/internal/login" replace />} />

            {/* Internal Console (/internal/...) */}
            <Route path="/internal" element={<AdminLayout />}>
              <Route index element={<AdminIndexRedirect />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              
              {/* Manajemen Konten (Brand & Referensi) */}
              <Route path="content" element={<AdminBrandListPage />} />
              <Route path="brands" element={<AdminBrandListPage />} />
              <Route path="brands/new" element={<AdminBrandCreatePage />} />
              <Route path="brands/:id" element={<AdminBrandDetailPage />} />
              <Route path="brands/:id/sync" element={<AdminBrandSyncPage />} />
              <Route path="brands/:id/add-manual" element={<AdminBrandAddManualPage />} />
              
              {/* Redirect review to Manajemen Konten */}
              <Route path="review" element={<Navigate to="/internal/brands?status=in-review" replace />} />
              
              {/* Manajemen Tim Admin & User */}
              <Route path="admins" element={<AdminTeamPage />} />
              <Route path="users" element={<AdminUsersPage />} />

              {/* Fallback inside internal */}
              <Route path="*" element={<Navigate to="/internal/brands" replace />} />
            </Route>

            {/* Backward compatibility: redirect any /admin/* to /internal/* */}
            <Route path="/admin/*" element={<Navigate to="/internal" replace />} />
            <Route path="/admin" element={<Navigate to="/internal" replace />} />

            {/* Fallback to Discover */}
            <Route path="*" element={<Navigate to="/discover" replace />} />
          </Routes>
        </div>
      </div>

      {/* Global Interactive Modals & Overlays */}
      <AuthModal />
      <SaveToCollectionModal />
      <ToastContainer />

    </div>
  );
};
