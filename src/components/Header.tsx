import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Truck,
  User,
  Utensils,
  X,
} from 'lucide-react';
import { AUSTIN_LOCATIONS } from '../data/mockData';
import type { ProfileSection, RouteView, UserProfile } from '../types/foodie';
import { Avatar } from './Avatar';

interface HeaderProps {
  route: RouteView;
  user: UserProfile;
  cartCount: number;
  wishlistCount: number;
  currentLocation: { id: string; label: string; detail: string };
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onLocationChange: (id: string) => void;
  onNavigate: (route: RouteView, section?: ProfileSection) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
}

const NAV_LINKS: { label: string; route: RouteView }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Menu', route: 'menu' },
  { label: 'Restaurants', route: 'restaurants' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function Header({
  route,
  user,
  cartCount,
  wishlistCount,
  currentLocation,
  searchQuery,
  onSearchChange,
  onLocationChange,
  onNavigate,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    onNavigate('menu');
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left: Logo + Location Selector */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span className="w-9 h-9 rounded-[10px] bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
              <Utensils className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-headline text-[22px] sm:text-[24px] leading-none text-light-on-surface tracking-tight">
              FoodieHub
            </span>
          </button>

          <div className="relative hidden xl:block">
            <button
              type="button"
              onClick={() => {
                setLocationOpen((o) => !o);
                setProfileOpen(false);
              }}
              aria-expanded={locationOpen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold">{currentLocation.label}</span>
              <ChevronDown className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
            </button>

            {locationOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-lg py-2 z-50">
                <p className="px-4 py-1.5 text-xs font-semibold text-light-on-surface-variant">
                  Choose Delivery Area
                </p>
                {AUSTIN_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      onLocationChange(loc.id);
                      setLocationOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 flex flex-col gap-0.5 hover:bg-light-primary-container/70 transition-colors cursor-pointer ${
                      loc.id === currentLocation.id ? 'bg-light-primary-container/50' : ''
                    }`}
                  >
                    <span className="text-sm font-semibold text-light-on-surface">{loc.label}</span>
                    <span className="text-xs text-light-on-surface-variant">{loc.detail}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = route === link.route || (link.route === 'menu' && route === 'details');
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => onNavigate(link.route)}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer relative py-1 ${
                  active
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-light-primary" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Utility icons + Auth + Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search food"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile', 'wishlist')}
            aria-label={`Wishlist with ${wishlistCount} saved dishes`}
            className="hidden sm:inline-flex relative items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-orange text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('cart')}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary text-[11px] font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full border border-light-outline-variant text-light-on-surface text-xs font-semibold hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Login / Sign Up
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((o) => !o);
                setLocationOpen(false);
              }}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="inline-flex items-center gap-1 pl-1 pr-2 py-1 rounded-full bg-light-primary-container border border-light-primary hover:opacity-95 transition-opacity cursor-pointer shrink-0"
            >
              <Avatar src={user.avatarUrl} name={user.fullName} className="w-7 h-7" />
              <ChevronDown className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-light-outline-variant/30 mb-1">
                  <p className="text-sm font-semibold text-light-on-surface truncate">
                    {user.isSignedIn ? user.fullName : 'Guest Foodie'}
                  </p>
                  <p className="text-xs text-light-on-surface-variant truncate">
                    {user.isSignedIn ? user.email : 'Sign in for saved history'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('profile', 'personal-info');
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-light-on-surface hover:bg-light-primary-container flex items-center gap-2.5 cursor-pointer"
                >
                  <User className="w-4 h-4 text-light-primary" />
                  <span>My Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('tracking');
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-light-on-surface hover:bg-light-primary-container flex items-center gap-2.5 cursor-pointer"
                >
                  <Truck className="w-4 h-4 text-light-primary" />
                  <span>Track Order</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-light-error hover:bg-light-error-container flex items-center gap-2.5 mt-1 border-t border-light-outline-variant/30 pt-2.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Inline Search Drawer */}
      {searchOpen && (
        <div className="border-t border-light-outline-variant/40 bg-light-surface-container-low px-4 sm:px-6 lg:px-8 py-3">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Chicken Biryani, Margherita Pizza, Dosa..."
                autoFocus
                className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant/40 bg-light-surface-container-lowest px-4 py-4 flex flex-col gap-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate('menu');
            }}
            className="flex items-center gap-2 pb-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dishes..."
              className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-light-primary text-white text-xs font-semibold cursor-pointer"
            >
              Go
            </button>
          </form>
          {NAV_LINKS.map((link) => (
            <button
              key={link.route}
              type="button"
              onClick={() => {
                onNavigate(link.route);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3 py-2 rounded-lg text-sm font-semibold ${
                route === link.route
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 mt-1 border-t border-light-outline-variant/30 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                onNavigate('profile', 'personal-info');
                setMobileMenuOpen(false);
              }}
              className="text-sm font-semibold text-light-primary px-3 py-2"
            >
              User Profile
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenAuth('login');
                setMobileMenuOpen(false);
              }}
              className="px-4 py-2 rounded-full border border-light-outline-variant text-xs font-semibold text-light-on-surface"
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
