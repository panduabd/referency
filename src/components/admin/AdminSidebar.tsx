import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { BrandLogo } from '../BrandLogo';
import { Badge } from '../ui/badge';
import { 
  RiDashboardLine, 
  RiFolder2Line, 
  RiShieldUserLine, 
  RiGroupLine, 
  RiLogoutBoxRLine, 
  RiArrowLeftRightLine 
} from '@remixicon/react';
import { cn } from '../../lib/utils';

interface AdminSidebarProps {
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  isOpenMobile, 
  onCloseMobile 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { adminSession, switchAdminRole, logoutAdmin, adminBrands, adminReferences } = useAppStore();

  if (!adminSession) return null;

  const isSuperAdmin = adminSession.role === 'Super Admin';
  const targetRole = isSuperAdmin ? 'Contributor' : 'Super Admin';

  // Count items needing review (brands + references)
  const pendingBrands = adminBrands.filter(b => b.status === 'Menunggu Review').length;
  const pendingRefs = adminReferences.filter(r => r.status === 'Menunggu Review').length;
  const totalPending = pendingBrands + pendingRefs;

  const isActive = (path: string) => {
    if (path === '/internal/brands' || path === '/admin/brands') {
      return location.pathname.startsWith('/internal/brands') || location.pathname.startsWith('/internal/content') || location.pathname.startsWith('/admin/brands') || location.pathname.startsWith('/admin/content');
    }
    return location.pathname === path;
  };

  const navItemClass = (path: string) => cn(
    'flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer',
    isActive(path)
      ? 'bg-neutral-900 text-white font-semibold shadow-xs'
      : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-neutral-200/90 bg-white flex flex-col justify-between transition-transform duration-200 ease-in-out lg:translate-x-0',
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Top Header */}
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-neutral-100">
            <Link to="/internal" className="flex items-center gap-2">
              <BrandLogo colored className="h-auto w-[115px]" />
            </Link>
            <Badge variant="secondary" className="text-[10px] uppercase font-bold">
              Internal
            </Badge>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-6">
            
            {/* Main Menu Links */}
            <div className="space-y-1">
              {isSuperAdmin && (
                <Link
                  to="/internal/dashboard"
                  onClick={onCloseMobile}
                  className={navItemClass('/internal/dashboard')}
                >
                  <span className="flex items-center gap-2.5">
                    <RiDashboardLine className="w-4 h-4" />
                    <span>Dashboard</span>
                  </span>
                </Link>
              )}

              {/* Unified Content Management */}
              <Link
                to="/internal/brands"
                onClick={onCloseMobile}
                className={navItemClass('/internal/brands')}
              >
                <span className="flex items-center gap-2.5">
                  <RiFolder2Line className="w-4 h-4" />
                  <span>Content Management</span>
                </span>
                {totalPending > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-neutral-950 border-0 leading-none">
                    {totalPending}
                  </span>
                )}
              </Link>
            </div>

            {/* Access & Users (Super Admin only) */}
            {isSuperAdmin && (
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
                  Access & Users
                </p>

                <Link
                  to="/internal/admins"
                  onClick={onCloseMobile}
                  className={navItemClass('/internal/admins')}
                >
                  <span className="flex items-center gap-2.5">
                    <RiShieldUserLine className="w-4 h-4" />
                    <span>Admin Team</span>
                  </span>
                </Link>

                <Link
                  to="/internal/users"
                  onClick={onCloseMobile}
                  className={navItemClass('/internal/users')}
                >
                  <span className="flex items-center gap-2.5">
                    <RiGroupLine className="w-4 h-4" />
                    <span>Public Users</span>
                  </span>
                </Link>
              </div>
            )}

          </div>
        </div>

        {/* Bottom User Profile & Switcher Footer */}
        <div className="p-3 border-t border-neutral-100 space-y-3 bg-neutral-50/50">
          
          {/* Active Admin Profile */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-neutral-200/80 shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={adminSession.avatar}
                alt={adminSession.name}
                className="w-8 h-8 rounded-full object-cover border border-neutral-200"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-neutral-900 truncate">
                  {adminSession.name}
                </p>
                <p className="text-[10px] text-neutral-400 font-mono truncate">
                  {adminSession.role}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                logoutAdmin();
                navigate('/internal/login');
              }}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Sign out"
            >
              <RiLogoutBoxRLine className="w-4 h-4" />
            </button>
          </div>

          {/* Single Role Switcher in Sidebar */}
          <button
            onClick={() => switchAdminRole(targetRole)}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-100 text-[11px] font-semibold text-neutral-700 transition active:scale-[0.98] cursor-pointer"
            title={`Switch to ${targetRole}`}
          >
            <RiArrowLeftRightLine className="w-3.5 h-3.5 text-neutral-400" />
            <span>Role: <strong>{adminSession.role}</strong> (Switch)</span>
          </button>

        </div>
      </aside>
    </>
  );
};