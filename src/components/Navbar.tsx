import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { 
  Search, 
  Bookmark, 
  Grid, 
  Compass, 
  Sun, 
  Moon, 
  Settings, 
  LogOut, 
  Lock, 
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { 
    userRole, 
    userProfile, 
    logoutUser, 
    openAuthModal, 
    searchQuery, 
    setSearchQuery,
    theme,
    setTheme
  } = useAppStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Debounced search sync
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 150);
    return () => clearTimeout(timer);
  }, [localSearch, setSearchQuery]);

  const toggleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else setTheme('dark');
  };

  const handleCollectionsClick = (e: React.MouseEvent) => {
    if (userRole === 'Guest') {
      e.preventDefault();
      openAuthModal('Sign in to access your moodboard collections');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 dark:border-neutral-800/80 glassmorphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Navigation */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 dark:bg-white flex items-center justify-center text-white dark:text-neutral-900 font-black text-lg tracking-tighter shadow-sm transition group-hover:scale-105">
              R
            </div>
            <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-neutral-50">
              referency<span className="text-brand-500 font-extrabold">.</span>
            </span>
          </Link>

          {/* Primary Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/discover"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                location.pathname === '/' || location.pathname === '/discover'
                  ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Discover</span>
            </Link>

            <Link
              to="/preview"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                location.pathname === '/preview'
                  ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Feed Preview</span>
            </Link>

            <Link
              to="/collections"
              onClick={handleCollectionsClick}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                location.pathname.startsWith('/collections')
                  ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Collections</span>
              {userRole === 'Guest' && (
                <Lock className="w-3 h-3 text-neutral-400 ml-0.5" />
              )}
            </Link>
          </nav>
        </div>

        {/* Center: Search input (Mobbin style) */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search references, creators, or tags..."
              className="w-full pl-9 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800/80 border border-transparent focus:border-neutral-300 dark:focus:border-neutral-700 rounded-full text-xs sm:text-sm focus:outline-none focus:bg-white dark:focus:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition shadow-inner placeholder:text-neutral-400"
            />
            {localSearch && (
              <button
                onClick={() => {
                  setLocalSearch('');
                  setSearchQuery('');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right Actions: Theme Toggle, Auth / User Avatar, Admin Link */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* User Auth Section */}
          {userRole === 'Guest' ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => openAuthModal('Sign in to access all features')}
                className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 transition"
              >
                Log In
              </button>
              <button
                onClick={() => openAuthModal('Join Referency for free')}
                className="px-3.5 py-1.5 text-xs sm:text-sm font-medium bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg shadow-sm transition"
              >
                Get Started
              </button>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-brand-500/20 transition"
              >
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-8 h-8 rounded-full object-cover border border-neutral-300 dark:border-neutral-700"
                />
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 hidden sm:block" />
              </button>

              {/* User Dropdown */}
              {isDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <div className="px-4 py-2.5 border-b border-neutral-100 dark:border-neutral-800">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                      {userProfile.name}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                      @{userProfile.handle}
                    </p>
                  </div>

                  <Link
                    to="/collections"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    <Bookmark className="w-4 h-4 text-neutral-400" />
                    <span>My Collections</span>
                  </Link>

                  <Link
                    to="/settings"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    <Settings className="w-4 h-4 text-neutral-400" />
                    <span>Settings</span>
                  </Link>

                  <div className="border-t border-neutral-100 dark:border-neutral-800 my-1" />

                  <button
                    onClick={logoutUser}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Quick link to Admin Portal (separated by URL) */}
          <Link
            to="/admin"
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300 border border-neutral-200 dark:border-neutral-800 rounded-md transition"
            title="Go to Admin Portal (/admin)"
          >
            <span>Admin</span>
          </Link>
        </div>

      </div>
    </header>
  );
};
