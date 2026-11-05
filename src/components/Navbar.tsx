import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { RiBookmarkLine as Bookmark, RiShapesLine as Shapes } from '@remixicon/react';
import { useAppStore } from '../store/useAppStore';
import { BrandLogo } from './BrandLogo';
import { BeamSearch } from './ui/beam-search';
import referencyIconWhite from '../../image/ICONLOGO_WHITE.png';

export const Navbar: React.FC = () => {
  const { userRole, userProfile, openAuthModal, logoutUser, searchQuery, setSearchQuery } = useAppStore();
  const [accountOpen, setAccountOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [menuAvatarError, setMenuAvatarError] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setAvatarError(false);
    setMenuAvatarError(false);
  }, [userProfile.avatar]);

  useEffect(() => {
    const header = headerRef.current;
    const app = header?.closest<HTMLElement>('.public-app');
    if (!header || !app) return;
    const updateHeight = () => app.style.setProperty('--navbar-height', `${header.getBoundingClientRect().height}px`);
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    updateHeight();
    return () => {
      observer.disconnect();
      app.style.removeProperty('--navbar-height');
    };
  }, []);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!accountRef.current?.contains(event.target as Node)) setAccountOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAccountOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-neutral-100 bg-white">
      <div className="site-container flex h-24 items-center justify-between gap-3 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-4 max-sm:py-5 sm:gap-5">
        <Link to="/" aria-label="Referency home" className="shrink-0">
          <BrandLogo colored className="h-auto w-[120px] sm:w-[184px]" />
        </Link>
        <div className="relative mx-auto min-w-0 w-full max-w-[520px] max-sm:order-last max-sm:max-w-none sm:mx-8">
          <BeamSearch
            ref={searchRef}
            aria-label="Search brands and categories"
            placeholder="Search brands, categories, inspiration..."
            value={searchQuery}
            onChange={(val) => {
              setSearchQuery(val);
              if (!['/', '/discover'].includes(location.pathname)) navigate('/discover');
            }}
            onSubmit={() => {
              if (!['/', '/discover'].includes(location.pathname)) navigate('/discover');
            }}
          />
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Link
              to="/tools"
              aria-label="Tools"
              title="Tools"
              className="hover-fill-light flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-neutral-900 transition-colors"
            >
              <Shapes size={22} aria-hidden="true" />
            </Link>
            <Link
              to="/collections"
              aria-label="Collections"
              title="Collections"
              className="hover-fill-light flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-neutral-900 transition-colors"
            >
              <Bookmark size={22} aria-hidden="true" />
            </Link>
          </div>
          {userRole === 'Guest' ? (
            <button
              type="button"
              onClick={() => openAuthModal('Welcome back')}
              className="hover-fill-dark inline-flex h-10 sm:h-11 items-center justify-center rounded-full bg-neutral-950 px-5 sm:px-6 text-[13px] font-semibold text-white transition-colors"
            >
              Log in
            </button>
          ) : (
            <div ref={accountRef} className="relative">
              <button
                aria-label="Your account"
                aria-expanded={accountOpen}
                aria-controls="account-menu"
                onClick={() => setAccountOpen(!accountOpen)}
                className="hover-fill-light flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-[#E5E7EB] dark:bg-neutral-800 transition-colors"
              >
                {userProfile.avatar && !avatarError ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    onError={() => setAvatarError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#E5E7EB] dark:bg-neutral-800 p-2 sm:p-2.5">
                    <img
                      src={referencyIconWhite}
                      alt="Referency"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
              </button>
              {accountOpen && (
                <div
                  id="account-menu"
                  className="absolute right-0 top-14 w-60 rounded-[8px] border border-neutral-200 bg-white p-2 z-50 shadow-lg"
                >
                  <div className="flex flex-col items-center text-center border-b border-neutral-100 p-3 mb-1.5">
                    {userProfile.avatar && !menuAvatarError ? (
                      <img
                        src={userProfile.avatar}
                        alt=""
                        onError={() => setMenuAvatarError(true)}
                        className="h-14 w-14 rounded-full object-cover border border-neutral-200"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5E7EB] dark:bg-neutral-800 p-3 border border-neutral-200">
                        <img
                          src={referencyIconWhite}
                          alt="Referency"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <p className="mt-2.5 w-full truncate text-xs font-semibold text-neutral-900">{userProfile.name}</p>
                    <p className="mt-0.5 w-full truncate text-[11px] text-neutral-500">{userProfile.email || `@${userProfile.handle}`}</p>
                  </div>
                  <Link
                    to="/settings"
                    onClick={() => setAccountOpen(false)}
                    className="hover-fill-light block w-full rounded-[6px] px-3 py-2 text-left text-xs font-semibold text-neutral-800 transition"
                  >
                    Settings
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logoutUser();
                      setAccountOpen(false);
                    }}
                    className="mt-1 block w-full rounded-[6px] border-0 bg-transparent px-3 py-2 text-left text-xs font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-none"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
