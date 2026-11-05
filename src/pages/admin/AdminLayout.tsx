import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { BrandLogo } from '../../components/BrandLogo';
import { RiMenuLine } from '@remixicon/react';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { adminSession } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!adminSession) {
      navigate('/internal/login', { replace: true });
    }
  }, [adminSession, navigate]);

  if (!adminSession) return null;

  // Get current section label for topbar breadcrumb
  const getSectionTitle = () => {
    const path = location.pathname;
    if (path.startsWith('/internal/dashboard') || path.startsWith('/admin/dashboard')) return 'Dashboard';
    if (path.startsWith('/internal/brands/new') || path.startsWith('/admin/brands/new')) return 'Add Brand';
    if (path.includes('/sync')) return 'Instagram Sync';
    if (path.includes('/add-manual')) return 'Add Reference Manually';
    if (path.startsWith('/internal/brands/') || path.startsWith('/internal/content/') || path.startsWith('/admin/brands/') || path.startsWith('/admin/content/')) return 'Content Details';
    if (path.startsWith('/internal/brands') || path.startsWith('/internal/content') || path.startsWith('/admin/brands') || path.startsWith('/admin/content')) return 'Content Management';
    if (path.startsWith('/internal/review') || path.startsWith('/admin/review')) return 'Content Management';
    if (path.startsWith('/internal/admins') || path.startsWith('/admin/admins')) return 'Admin Team';
    if (path.startsWith('/internal/users') || path.startsWith('/admin/users')) return 'Public Users';
    return 'Internal';
  };

  return (
    <div className="min-h-screen bg-neutral-50/60 text-neutral-900 font-sans antialiased">
      {/* Left Sidebar */}
      <AdminSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area (Offset by sidebar width on lg screens) */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        
        {/* Minimalist Top App Bar */}
        <header className="sticky top-0 z-30 h-14 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition"
              aria-label="Open Menu"
            >
              <RiMenuLine className="w-5 h-5" />
            </button>

            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2">
              <BrandLogo colored className="h-auto w-24" />
            </div>

            {/* Desktop Current Section Header */}
            <div className="hidden lg:flex items-center gap-2 text-xs">
              <span className="text-neutral-400 font-medium">Admin</span>
              <span className="text-neutral-300">/</span>
              <span className="font-semibold text-neutral-800">{getSectionTitle()}</span>
            </div>
          </div>

          {/* Right side is kept clean as requested */}
          <div />
        </header>

        {/* Routed Content View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};