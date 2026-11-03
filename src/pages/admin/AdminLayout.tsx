import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { CheckboxOn as CheckSquare, Users, Logout as LogOut, ArrowLeft } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { adminSession, logoutAdmin } = useAppStore();

  useEffect(() => {
    if (!adminSession) {
      navigate('/admin/login');
    }
  }, [adminSession, navigate]);

  if (!adminSession) return null;

  const isSuperAdmin = adminSession.role === 'Super Admin';

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col antialiased">
      
      {/* Clean Minimalism Top Navigation */}
      <header className="h-16 border-b border-neutral-850 bg-neutral-900/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white text-neutral-950 font-black flex items-center justify-center text-sm">
              R
            </div>
            <span className="font-bold text-sm tracking-tight text-white">
              referency <span className="text-neutral-500 font-mono text-xs">/ admin</span>
            </span>
          </div>

          {/* Admin Nav Links */}
          <nav className="flex items-center gap-1">
            <Link
              to="/admin/curation"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                location.pathname === '/admin/curation'
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Curation Review</span>
            </Link>

            {isSuperAdmin && (
              <Link
                to="/admin/users"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  location.pathname === '/admin/users'
                    ? 'bg-neutral-800 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Admin Team</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Right side: Session badge & Logout */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
              isSuperAdmin 
                ? 'bg-purple-950 text-purple-300 border border-purple-800/50' 
                : 'bg-blue-950 text-blue-300 border border-blue-800/50'
            }`}>
              {adminSession.role}
            </span>
            <span className="text-xs text-neutral-400 hidden sm:inline">
              {adminSession.name}
            </span>
          </div>

          <Link
            to="/discover"
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition px-2 py-1"
            title="Return to User App"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">User App</span>
          </Link>

          <Button03
            variant="ghost"
            size="icon-sm"
            onClick={() => {
              logoutAdmin();
              navigate('/admin/login');
            }}
            className="text-neutral-400 hover:text-rose-400"
            title="Sign out of admin"
          >
            <LogOut className="w-4 h-4" />
          </Button03>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <Outlet />
      </main>

    </div>
  );
};
