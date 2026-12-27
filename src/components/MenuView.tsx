import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { FOOD_CATEGORIES, MENU_ITEMS, RESTAURANTS } from '../data/mockData';
import type { MenuItem } from '../types/foodie';
import { FoodCard } from './FoodCard';

interface MenuViewProps {
  searchQuery: string;
  categoryFilter: string;
  restaurantFilter: string;
  wishlistIds: string[];
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onRestaurantChange: (restId: string) => void;
  onOpenDishDetails: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onToggleWishlist: (id: string) => void;
}

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating-desc';
const PAGE_SIZE = 6;

export function MenuView({
  searchQuery,
  categoryFilter,
  restaurantFilter,
  wishlistIds,
  onSearchChange,
  onCategoryChange,
  onRestaurantChange,
  onOpenDishDetails,
  onAddToCart,
  onToggleWishlist,
}: MenuViewProps) {
  const [maxPrice, setMaxPrice] = useState(20);
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [page, setPage] = useState(1);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (restaurantFilter !== 'All' && item.restaurantId !== restaurantFilter) return false;
      if (item.price > maxPrice) return false;
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'nonveg' && item.isVeg) return false;
      if (item.rating < minRating) return false;
      if (onlyPopular && item.popularity < 90) return false;
      if (q) {
        const hay = `${item.name} ${item.restaurantName} ${item.category} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating-desc') sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [categoryFilter, dietFilter, maxPrice, minRating, onlyPopular, restaurantFilter, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetFilters = () => {
    onCategoryChange('All');
    onRestaurantChange('All');
    onSearchChange('');
    setMaxPrice(20);
    setDietFilter('all');
    setMinRating(0);
    setOnlyPopular(false);
    setSortBy('popular');
    setPage(1);
  };

  const activeRestaurantName =
    restaurantFilter === 'All'
      ? null
      : RESTAURANTS.find((r) => r.id === restaurantFilter)?.name ?? null;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl sm:text-[36px] leading-tight text-light-on-surface">
            {activeRestaurantName ? activeRestaurantName : 'Explore Full Menu'}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-1 tabular-nums">
            Showing {filteredItems.length} fresh dishes ready to order
            {categoryFilter !== 'All' ? ` in ${categoryFilter}` : ''}
          </p>
        </div>

        {(categoryFilter !== 'All' || restaurantFilter !== 'All' || searchQuery || dietFilter !== 'all' || minRating > 0 || onlyPopular || maxPrice < 20) && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:opacity-80 cursor-pointer w-fit"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Filters */}
        <aside className="lg:col-span-3 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-5 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-2 pb-3 border-b border-light-outline-variant/30">
            <SlidersHorizontal className="w-4 h-4 text-light-primary" />
            <h2 className="text-base font-semibold text-light-on-surface">Filters</h2>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-light-on-surface-variant">Food Categories</h3>
            <div className="flex flex-wrap lg:flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  setPage(1);
                }}
                className={`text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  categoryFilter === 'All'
                    ? 'bg-light-primary-container text-light-on-primary-container font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                All Categories
              </button>
              {FOOD_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onCategoryChange(cat.name);
                    setPage(1);
                  }}
                  className={`text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    categoryFilter === cat.name
                      ? 'bg-light-primary-container text-light-on-primary-container font-semibold'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant/30">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-light-on-surface-variant">Price Range</span>
              <span className="font-mono font-medium text-light-primary tabular-nums">
                Up to ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={20}
              step={1}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Maximum dish price"
              className="accent-light-primary w-full cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-light-on-surface-variant tabular-nums">
              <span>$5</span>
              <span>$20</span>
            </div>
          </div>

          {/* Veg / Non-Veg */}
          <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant/30">
            <h3 className="text-xs font-semibold text-light-on-surface-variant">Dietary Preference</h3>
            <div className="flex gap-1 p-1 rounded-lg bg-light-surface-container-low">
              {(['all', 'veg', 'nonveg'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setDietFilter(opt);
                    setPage(1);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    dietFilter === opt
                      ? 'bg-white text-light-on-surface shadow-sm'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {opt === 'all' ? 'All' : opt === 'veg' ? 'Veg' : 'Non-Veg'}
                </button>
              ))}
            </div>
          </div>

          {/* Customer Rating */}
          <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant/30">
            <h3 className="text-xs font-semibold text-light-on-surface-variant">Customer Rating</h3>
            <div className="flex flex-col gap-1.5">
              {[
                { label: 'All ratings', value: 0 },
                { label: '4.5 & above', value: 4.5 },
                { label: '4.8 & above', value: 4.8 },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm text-light-on-surface cursor-pointer">
                  <input
                    type="radio"
                    name="rating-filter"
                    checked={minRating === opt.value}
                    onChange={() => {
                      setMinRating(opt.value);
                      setPage(1);
                    }}
                    className="accent-light-primary"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Popularity */}
          <label className="flex items-center justify-between pt-4 border-t border-light-outline-variant/30 text-sm text-light-on-surface cursor-pointer">
            <span className="font-medium">Popular dishes only</span>
            <input
              type="checkbox"
              checked={onlyPopular}
              onChange={(e) => {
                setOnlyPopular(e.target.checked);
                setPage(1);
              }}
              className="accent-light-primary w-4 h-4 rounded"
            />
          </label>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Search + Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setPage(1);
                }}
                placeholder="Search foods, cuisines, or restaurants..."
                className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2.5 text-sm text-light-on-surface"
              />
            </div>

            <select
              aria-label="Sort dishes"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setPage(1);
              }}
              className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-sm font-medium text-light-on-surface cursor-pointer"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>
          </div>

          {/* Grid */}
          {pageItems.length === 0 ? (
            <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-12 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-xl text-light-on-surface">No matching dishes found</p>
              <p className="text-sm text-light-on-surface-variant max-w-sm">
                Try adjusting your price range, dietary toggle, or search keywords.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-5 py-2.5 rounded-full bg-light-primary text-white text-sm font-semibold cursor-pointer"
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {pageItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  isWishlisted={wishlistIds.includes(item.id)}
                  onOpenDetails={onOpenDishDetails}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm font-medium text-light-on-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-10 h-10 rounded-lg text-sm font-semibold tabular-nums cursor-pointer ${
                    num === currentPage
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm font-medium text-light-on-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
