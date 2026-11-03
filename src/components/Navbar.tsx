import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bookmark, Close, Search, Shapes, User } from 'pixelarticons/react';
import { useAppStore } from '../store/useAppStore';
import { BrandLogo } from './BrandLogo';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const Navbar: React.FC = () => {
  const { userRole, userProfile, openAuthModal, logoutUser, searchQuery, setSearchQuery } = useAppStore();
  const [accountOpen, setAccountOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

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
            <Button03
              type="button"
              aria-label="Clear search"
              onClick={() => { setSearchQuery(''); searchRef.current?.focus(); }}
              variant="ghost"
              size="icon-sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500"
            >
              <Close width={18} height={18} aria-hidden="true" />
            </Button03>
          )}
        </form>
        <div className="flex shrink-0 items-center gap-2">
          <Button03
            to="/preview"
            aria-label="Tools"
            title="Tools — Feed Preview"
            variant="secondary"
            size="icon"
            className="sm:h-11 sm:w-11"
          >
            <Shapes width={20} height={20} aria-hidden="true" />
          </Button03>
          <Button03
            to="/collections"
            aria-label="Saved collections"
            onClick={(event) => {
              if (userRole === 'Guest') {
                event.preventDefault();
                openAuthModal('Log in to save your inspiration');
              }
            }}
            variant="secondary"
            size="icon"
            className="sm:h-11 sm:w-11"
          >
            <Bookmark width={20} height={20} aria-hidden="true" />
          </Button03>
          {userRole === 'Guest' ? (
            <Button03
              onClick={() => openAuthModal('Welcome to Referency')}
              variant="primary"
              size="md"
              className="sm:h-11 sm:px-7"
            >
              Log in
            </Button03>
          ) : (
            <div ref={accountRef} className="relative">
              <Button03
                aria-label="Your account"
                aria-expanded={accountOpen}
                aria-controls="account-menu"
                onClick={() => setAccountOpen(!accountOpen)}
                variant="secondary"
                size="icon"
                className="h-11 w-11"
              >
                <User width={20} height={20} aria-hidden="true" />
              </Button03>
              {accountOpen && (
                <div id="account-menu" className="absolute right-0 top-14 w-56 rounded-[8px] border border-neutral-200 bg-white p-2 shadow-subtle">
                  <p className="truncate px-3 py-3 text-xs text-neutral-500">{userProfile.name}</p>
                  <Link to="/settings" onClick={() => setAccountOpen(false)} className="hover-fill-light block rounded-[8px] px-3 py-2 text-sm">Account settings</Link>
                  <Button03
                    onClick={() => { logoutUser(); setAccountOpen(false); }}
                    variant="secondary"
                    size="sm"
                    className="w-full text-left justify-start"
                  >
                    Log out
                  </Button03>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
