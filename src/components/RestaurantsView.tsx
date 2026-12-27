import { useState } from 'react';
import { Clock, Heart, Search, Star } from 'lucide-react';
import { RESTAURANTS } from '../data/mockData';
import { DishImage } from './DishImage';

interface RestaurantsViewProps {
  favoriteRestaurantIds: string[];
  onOpenRestaurant: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function RestaurantsView({
  favoriteRestaurantIds,
  onOpenRestaurant,
  onToggleFavorite,
}: RestaurantsViewProps) {
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filtered = RESTAURANTS.filter((r) => {
    if (onlyFavorites && !favoriteRestaurantIds.includes(r.id)) return false;
    if (!query.trim()) return true;
    const hay = `${r.name} ${r.cuisine} ${r.neighborhood} ${r.specialtyDish}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl sm:text-[36px] text-light-on-surface">
            Austin Neighborhood Kitchens
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-1">
            Order directly from top-rated independent restaurants near you.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search kitchens..."
              className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`px-3.5 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap cursor-pointer ${
              onlyFavorites
                ? 'border-light-primary bg-light-primary-container text-light-on-primary-container'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
            }`}
          >
            Favorites ({favoriteRestaurantIds.length})
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-12 text-center">
          <p className="font-headline text-xl text-light-on-surface">No kitchens matched</p>
          <p className="text-sm text-light-on-surface-variant mt-1">Try clearing your search or favorites filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((restaurant) => {
            const isFav = favoriteRestaurantIds.includes(restaurant.id);
            return (
              <article
                key={restaurant.id}
                className="group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <DishImage
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  {restaurant.offerLabel && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-brand-orange text-white text-xs font-semibold shadow-sm">
                      {restaurant.offerLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(restaurant.id)}
                    aria-label={isFav ? `Remove ${restaurant.name} from favorites` : `Save ${restaurant.name} to favorites`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-light-outline-variant/40 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'fill-light-secondary text-light-secondary' : 'text-light-on-surface-variant'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-5 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-semibold text-light-on-surface">{restaurant.name}</h2>
                      <p className="text-xs text-light-on-surface-variant">
                        {restaurant.cuisine} · {restaurant.neighborhood}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-success-container text-on-success-container text-xs font-semibold tabular-nums shrink-0">
                      <Star className="w-3 h-3 fill-current" />
                      {restaurant.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className="text-sm text-light-on-surface-variant leading-relaxed flex-1">
                    {restaurant.tagline}
                  </p>

                  <div className="pt-3 border-t border-light-outline-variant/25 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-light-on-surface-variant tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-light-primary" />
                      {restaurant.deliveryTime} · ${restaurant.deliveryFee.toFixed(2)} fee
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenRestaurant(restaurant.id)}
                      className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
                    >
                      View Menu
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
