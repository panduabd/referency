import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bookmark, Close, Search, Shapes, User } from 'pixelarticons/react';
import { useAppStore } from '../store/useAppStore';
import { BrandLogo } from './BrandLogo';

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

  const userInitials = userProfile.name
    ? userProfile.name.trim().split(/\s+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '';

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
        <form
          role="search"
          className="relative mx-auto min-w-0 w-full max-w-[520px] max-sm:order-last max-sm:max-w-none sm:mx-8"
          onSubmit={(event) => {
            event.preventDefault();
            if (!['/', '/discover'].includes(location.pathname)) navigate('/discover');
          }}
        >
          <Search width={20} height={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            ref={searchRef}
            type="search"
            aria-label="Search brands and categories"
            placeholder="Search brands, categories, inspiration..."
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              if (!['/', '/discover'].includes(location.pathname)) navigate('/discover');
            }}
            className="navbar-search hover-fill-muted h-12 w-full rounded-full border-0 bg-neutral-100 pl-12 pr-11 text-[13px] font-semibold placeholder:text-neutral-500"
          />
          {searchQuery && (
            <button type="button" aria-label="Clear search" onClick={() => { setSearchQuery(''); searchRef.current?.focus(); }} className="hover-fill-muted absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500">
              <Close width={18} height={18} aria-hidden="true" />
            </button>
          )}
        </form>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/tools"
            aria-label="Tools"
            title="Tools"
            className="hover-fill-light flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
          >
            <Shapes width={23} height={23} aria-hidden="true" />
          </Link>
          <Link
            to="/saved"
            aria-label="Saved collections"
            className="hover-fill-light flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
          >
            <Bookmark width={23} height={23} aria-hidden="true" />
          </Link>
          {userRole === 'Guest' ? (
            <button onClick={() => openAuthModal('Welcome to Referency')} className="hover-fill-dark h-10 rounded-full bg-neutral-950 px-5 text-[13px] font-semibold text-white sm:h-11 sm:px-7">Log in</button>
          ) : (
            <div ref={accountRef} className="relative">
              <button
                aria-label="Your account"
                aria-expanded={accountOpen}
                aria-controls="account-menu"
                onClick={() => setAccountOpen(!accountOpen)}
                className="hover-fill-light flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center overflow-hidden rounded-full border border-neutral-200"
              >
                {userProfile.avatar && !avatarError ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    onError={() => setAvatarError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : userInitials ? (
                  <span className="text-xs font-semibold text-neutral-800">{userInitials}</span>
                ) : (
                  <User width={21} height={21} aria-hidden="true" />
                )}
              </button>
              {accountOpen && (
                <div
                  id="account-menu"
                  className="absolute right-0 top-14 w-60 rounded-[8px] border border-neutral-200 bg-white p-2 shadow-subtle z-50"
                >
                  <div className="flex items-center gap-3 border-b border-neutral-100 p-2.5 mb-1">
                    {userProfile.avatar && !menuAvatarError ? (
                      <img
                        src={userProfile.avatar}
                        alt=""
                        onError={() => setMenuAvatarError(true)}
                        className="h-9 w-9 rounded-full object-cover border border-neutral-200"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 font-semibold text-xs border border-neutral-200">
                        {userInitials || <User width={18} height={18} aria-hidden="true" />}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-neutral-900">{userProfile.name}</p>
                      <p className="truncate text-[11px] text-neutral-500">{userProfile.email || `@${userProfile.handle}`}</p>
                    </div>
                  </div>
                  <Link
                    to="/settings"
                    onClick={() => setAccountOpen(false)}
                    className="hover-fill-light block rounded-[6px] px-3 py-2 text-xs font-semibold text-neutral-800"
                  >
                    Settings
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logoutUser();
                      setAccountOpen(false);
                    }}
                    className="mt-1 w-full rounded-full border border-red-600 bg-transparent px-3 py-2 text-center text-xs font-semibold text-red-600 transition-colors duration-200 hover:bg-red-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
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
