import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Heart,
  MapPin,
  Search,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  AUSTIN_LOCATIONS,
  FOOD_CATEGORIES,
  IMAGES,
  MENU_ITEMS,
  RESTAURANTS,
} from '../data/mockData';
import type { MenuItem, RouteView } from '../types/foodie';
import { DishImage } from './DishImage';
import { FoodCard } from './FoodCard';

interface HomeViewProps {
  currentLocation: { id: string; label: string; detail: string };
  searchQuery: string;
  wishlistIds: string[];
  favoriteRestaurantIds: string[];
  onLocationChange: (id: string) => void;
  onSearchChange: (q: string) => void;
  onNavigate: (route: RouteView) => void;
  onSelectCategory: (category: string) => void;
  onOpenRestaurant: (id: string) => void;
  onOpenDishDetails: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onToggleWishlist: (id: string) => void;
  onToggleFavoriteRestaurant: (id: string) => void;
}

export function HomeView({
  currentLocation,
  searchQuery,
  wishlistIds,
  favoriteRestaurantIds,
  onLocationChange,
  onSearchChange,
  onNavigate,
  onSelectCategory,
  onOpenRestaurant,
  onOpenDishDetails,
  onAddToCart,
  onToggleWishlist,
  onToggleFavoriteRestaurant,
}: HomeViewProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const popularDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 8);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('menu');
  };

  return (
    <div className="flex flex-col">
      {/* Slim Free Delivery Banner */}
      {bannerVisible && (
        <div className="bg-light-primary text-light-on-primary text-xs sm:text-sm py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="truncate font-medium">
                Free delivery on orders over $35 · Use code{' '}
                <strong className="font-mono tracking-wide">FOODIE20</strong> for 20% off your meal
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss delivery banner"
              className="p-0.5 rounded-full hover:bg-white/15 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-light-primary">
              <span>20% Off First Order</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span className="text-light-on-surface-variant">
                Fast Austin Delivery in 20–35 min
              </span>
            </div>

            <h1 className="font-headline text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight text-light-on-surface text-balance">
              Delicious Food Delivered To Your Doorstep
            </h1>

            <p className="text-base sm:text-lg text-light-on-surface-variant max-w-xl leading-relaxed">
              Explore your favorite meals from the best restaurants around you, cooked fresh and
              brought straight to your table.
            </p>

            {/* Search + Location Form */}
            <form
              onSubmit={handleHeroSearch}
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-2 shadow-sm flex flex-col sm:flex-row gap-2"
            >
              <div className="flex items-center gap-2 px-3 py-2 sm:w-[40%] sm:border-r border-light-outline-variant/40">
                <MapPin className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <select
                  aria-label="Select delivery location"
                  value={currentLocation.id}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-light-on-surface focus:outline-none cursor-pointer"
                >
                  {AUSTIN_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 flex-1">
                <Search className="w-4 h-4 text-light-on-surface-variant shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search biryani, pizza, dosa..."
                  className="w-full bg-transparent text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                Order Now
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-light-on-surface-variant">
              <span className="tabular-nums">6+ Neighborhood Kitchens</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">4.8 Average Kitchen Rating</span>
              <span aria-hidden="true">·</span>
              <span>Free Delivery Over $35</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-md min-h-[300px] sm:min-h-[380px] border border-light-outline-variant/40">
            <DishImage
              src={IMAGES.heroFeast}
              alt="Table spread of curries, flatbreads, dumplings, and fresh salads from FoodieHub Austin"
              className="w-full h-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6 text-white">
              <p className="text-xs font-medium text-white/90 mb-1">
                Limited Offer · Code FOODIE20
              </p>
              <p className="font-headline text-2xl sm:text-[28px] leading-tight">
                Spice Route Kitchen &amp; Local Favorites
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories (All 10) */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-light-outline-variant/30">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-headline text-2xl sm:text-[32px] leading-tight text-light-on-surface">
              Explore Food Categories
            </h2>
            <p className="text-sm text-light-on-surface-variant mt-1">
              Craving comfort classics or something spicy? Pick a category to start browsing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>See Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {FOOD_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className="group flex flex-col items-center gap-2.5 p-3 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 hover:border-light-primary/60 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-light-surface-container-low">
                <DishImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-sm font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-light-outline-variant/30">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-headline text-2xl sm:text-[32px] leading-tight text-light-on-surface">
              Popular Dishes Near You
            </h2>
            <p className="text-sm text-light-on-surface-variant mt-1">
              Most ordered plates across {currentLocation.label} today.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDishes.map((item) => (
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
      </section>

      {/* Popular Restaurants */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-light-outline-variant/30">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-headline text-2xl sm:text-[32px] leading-tight text-light-on-surface">
              Popular Restaurants
            </h2>
            <p className="text-sm text-light-on-surface-variant mt-1">
              Hand-picked Austin kitchens known for consistent quality and warm delivery.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('restaurants')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>All Kitchens</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESTAURANTS.map((restaurant) => {
            const isFav = favoriteRestaurantIds.includes(restaurant.id);
            return (
              <article
                key={restaurant.id}
                className="group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onOpenRestaurant(restaurant.id)}
                    className="block w-full h-full cursor-pointer"
                    aria-label={`Browse ${restaurant.name} menu`}
                  >
                    <DishImage
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>
                  {restaurant.offerLabel && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-brand-orange text-white text-xs font-semibold shadow-sm">
                      {restaurant.offerLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleFavoriteRestaurant(restaurant.id)}
                    aria-label={isFav ? `Unfavorite ${restaurant.name}` : `Favorite ${restaurant.name}`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-light-outline-variant/40 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'fill-light-secondary text-light-secondary' : 'text-light-on-surface-variant'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRestaurant(restaurant.id)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                        {restaurant.name}
                      </h3>
                    </button>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-success-container text-on-success-container text-xs font-semibold tabular-nums shrink-0">
                      <Star className="w-3 h-3 fill-current" />
                      {restaurant.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className="text-xs text-light-on-surface-variant">
                    {restaurant.cuisine} · {restaurant.neighborhood}
                  </p>

                  <div className="mt-auto pt-3 border-t border-light-outline-variant/25 flex items-center justify-between text-xs text-light-on-surface-variant tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-light-primary" />
                      {restaurant.deliveryTime}
                    </span>
                    <span>${restaurant.deliveryFee.toFixed(2)} delivery</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
