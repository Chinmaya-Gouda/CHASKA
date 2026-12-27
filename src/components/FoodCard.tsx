import { Heart, Plus, Star } from 'lucide-react';
import type { MenuItem } from '../types/foodie';
import { DishImage } from './DishImage';

interface FoodCardProps {
  item: MenuItem;
  isWishlisted: boolean;
  onOpenDetails: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onToggleWishlist: (id: string) => void;
}

export function FoodCard({
  item,
  isWishlisted,
  onOpenDetails,
  onAddToCart,
  onToggleWishlist,
}: FoodCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
      {/* Image area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
        <button
          type="button"
          onClick={() => onOpenDetails(item.id)}
          className="block w-full h-full cursor-pointer text-left"
          aria-label={`View details for ${item.name}`}
        >
          <DishImage
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </button>

        {item.discountLabel && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-light-secondary text-white text-[11px] font-semibold shadow-sm">
            {item.discountLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(item.id)}
          aria-label={isWishlisted ? `Remove ${item.name} from wishlist` : `Save ${item.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border border-light-outline-variant/40 flex items-center justify-center text-light-on-surface hover:scale-105 transition-transform cursor-pointer shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-light-secondary text-light-secondary' : 'text-light-on-surface-variant'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 ${
                item.isVeg ? 'border-success' : 'border-light-secondary'
              }`}
              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  item.isVeg ? 'bg-success' : 'bg-light-secondary'
                }`}
              />
            </span>
            <span className="truncate font-medium">{item.restaurantName}</span>
          </div>
          <span className="flex items-center gap-1 font-semibold text-light-on-surface tabular-nums shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            {item.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetails(item.id)}
          className="text-left cursor-pointer"
        >
          <h3 className="text-base font-semibold text-light-on-surface group-hover:text-light-primary transition-colors line-clamp-1">
            {item.name}
          </h3>
        </button>

        <p className="text-xs text-light-on-surface-variant leading-relaxed line-clamp-2 flex-1">
          {item.description}
        </p>

        <div className="pt-2 mt-auto flex items-center justify-between gap-3 border-t border-light-outline-variant/25">
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-base font-semibold text-light-on-surface">
              ${item.price.toFixed(2)}
            </span>
            {item.originalPrice && (
              <span className="text-xs text-light-on-surface-variant line-through">
                ${item.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(item)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
