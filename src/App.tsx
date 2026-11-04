import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { DiscoverPage } from './pages/DiscoverPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { FeedPreviewPage } from './pages/FeedPreviewPage';
import { ToolsPage } from './pages/ToolsPage';
import { ReferenceDetailPage } from './pages/ReferenceDetailPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminCurationPage } from './pages/admin/AdminCurationPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AuthModal } from './components/AuthModal';
import { SaveToCollectionModal } from './components/SaveToCollectionModal';
import { ToastContainer } from './components/ToastContainer';

export const App: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className={`min-h-screen bg-white text-neutral-950 flex flex-col font-sans ${isAdminRoute ? '' : 'public-app'}`}>
      
      {/* Show Main Public Navbar only on non-admin routes */}
      {!isAdminRoute && <Navbar />}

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

          {/* Admin routes (Clean Minimalism separated by URL) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/curation" replace />} />
            <Route path="curation" element={<AdminCurationPage />} />
            <Route path="users" element={<AdminUsersPage />} />
          </Route>

          {/* Fallback to Discover */}
          <Route path="*" element={<Navigate to="/discover" replace />} />
        </Routes>
      </div>

      {/* Global Interactive Modals & Overlays */}
      <AuthModal />
      <SaveToCollectionModal />
      <ToastContainer />

    </div>
  );
};
