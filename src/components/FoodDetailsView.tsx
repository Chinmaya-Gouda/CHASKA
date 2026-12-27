import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { MENU_ITEMS } from '../data/mockData';
import type { CustomerReview, MenuItem } from '../types/foodie';
import { DishImage } from './DishImage';
import { FoodCard } from './FoodCard';

interface FoodDetailsViewProps {
  item: MenuItem;
  wishlistIds: string[];
  defaultReviewerName: string;
  onBack: () => void;
  onOpenRestaurant: (id: string) => void;
  onOpenDishDetails: (id: string) => void;
  onAddToCart: (
    item: MenuItem,
    opts?: { quantity?: number; unitPrice?: number; customizationSummary?: string }
  ) => void;
  onToggleWishlist: (id: string) => void;
}

export function FoodDetailsView({
  item,
  wishlistIds,
  defaultReviewerName,
  onBack,
  onOpenRestaurant,
  onOpenDishDetails,
  onAddToCart,
  onToggleWishlist,
}: FoodDetailsViewProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [extraReviews, setExtraReviews] = useState<Record<string, CustomerReview[]>>({});
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    const defaults: Record<string, string> = {};
    item.customizations.forEach((group) => {
      if (group.required && group.options[0]) {
        defaults[group.id] = group.options[0].id;
      }
    });
    setSelectedOptions(defaults);
    setQuantity(1);
  }, [item]);

  const { unitPrice, customizationSummary } = useMemo(() => {
    let delta = 0;
    const labels: string[] = [];
    item.customizations.forEach((group) => {
      const optId = selectedOptions[group.id];
      const opt = group.options.find((o) => o.id === optId);
      if (opt) {
        delta += opt.priceDelta;
        labels.push(opt.label);
      }
    });
    return {
      unitPrice: Number((item.price + delta).toFixed(2)),
      customizationSummary: labels.join(' · ') || 'Standard preparation',
    };
  }, [item, selectedOptions]);

  const relatedItems = MENU_ITEMS.filter(
    (other) => other.id !== item.id && (other.category === item.category || other.restaurantId === item.restaurantId)
  ).slice(0, 4);

  const fallbackRelated =
    relatedItems.length >= 4
      ? relatedItems
      : [
          ...relatedItems,
          ...MENU_ITEMS.filter((m) => m.id !== item.id && !relatedItems.some((r) => r.id === m.id)).slice(
            0,
            4 - relatedItems.length
          ),
        ];

  const allReviews = [...(extraReviews[item.id] ?? []), ...item.reviews];
  const isWishlisted = wishlistIds.includes(item.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: defaultReviewerName || 'FoodieHub Guest',
      rating: reviewRating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      comment: reviewText.trim(),
    };
    setExtraReviews((prev) => ({
      ...prev,
      [item.id]: [newReview, ...(prev[item.id] ?? [])],
    }));
    setReviewText('');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-12">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-surface-variant hover:text-light-primary mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </button>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-3xl overflow-hidden border border-light-outline-variant/40 shadow-sm aspect-[4/3] bg-light-surface-container-low">
            <DishImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 sm:p-8 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onOpenRestaurant(item.restaurantId)}
                className="text-sm font-semibold text-light-primary hover:underline cursor-pointer"
              >
                {item.restaurantName}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(item.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-on-surface-variant hover:text-light-secondary cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-light-secondary text-light-secondary' : ''
                  }`}
                />
                <span>{isWishlisted ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5 text-xs text-light-on-surface-variant">
                <span>{item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
                <span aria-hidden="true">·</span>
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.prepTime}
                </span>
              </div>
              <h1 className="font-headline text-3xl sm:text-[36px] leading-tight text-light-on-surface">
                {item.name}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-success-container text-on-success-container text-xs font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current" />
                {item.rating.toFixed(1)}
              </span>
              <span className="text-sm text-light-on-surface-variant tabular-nums">
                {item.reviewCount + (extraReviews[item.id]?.length ?? 0)} ratings &amp; reviews
              </span>
            </div>

            <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              {item.description}
            </p>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="font-headline text-3xl text-light-on-surface">
                ${unitPrice.toFixed(2)}
              </span>
              {item.originalPrice && (
                <span className="text-sm text-light-on-surface-variant line-through">
                  ${item.originalPrice.toFixed(2)}
                </span>
              )}
              {item.discountLabel && (
                <span className="text-xs font-semibold text-light-secondary">{item.discountLabel}</span>
              )}
            </div>

            {/* Customizations */}
            <div className="flex flex-col gap-5 pt-4 border-t border-light-outline-variant/30">
              {item.customizations.map((group) => (
                <div key={group.id} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-light-on-surface">{group.title}</span>
                    <span className="text-xs text-light-on-surface-variant">
                      {group.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.options.map((opt) => {
                      const active = selectedOptions[group.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setSelectedOptions((prev) => ({
                              ...prev,
                              [group.id]:
                                !group.required && prev[group.id] === opt.id ? '' : opt.id,
                            }))
                          }
                          className={`px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 text-sm transition-colors cursor-pointer ${
                            active
                              ? 'border-light-primary bg-light-primary-container/60 text-light-on-primary-container font-semibold'
                              : 'border-light-outline-variant/50 bg-light-surface-container-low text-light-on-surface hover:border-light-primary/60'
                          }`}
                        >
                          <span className="truncate">{opt.label}</span>
                          {opt.priceDelta > 0 && (
                            <span className="text-xs tabular-nums shrink-0">
                              +${opt.priceDelta.toFixed(2)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Qty + Add to Cart */}
            <div className="pt-4 border-t border-light-outline-variant/30 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between rounded-full border border-light-outline-variant bg-light-surface-container-low px-2 py-1 sm:w-32 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-white cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(item, { quantity, unitPrice, customizationSummary })}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="tabular-nums">
                  Add to Cart · ${(unitPrice * quantity).toFixed(2)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-2xl text-light-on-surface">Customer Reviews</h2>
            {allReviews.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant">
                Be the first customer to share a review for {item.name}.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {allReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/30"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-light-on-surface">{rev.author}</span>
                      <span className="text-xs text-light-on-surface-variant">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mb-2">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-light-outline-variant'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-light-on-surface-variant">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleReviewSubmit} className="lg:col-span-5 flex flex-col gap-3">
            <h3 className="text-base font-semibold text-light-on-surface">Write a Review</h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= reviewRating
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-light-outline-variant'
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              required
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder={`How did ${item.name} taste?`}
              className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-3 text-sm text-light-on-surface"
            />
            <button
              type="submit"
              className="w-fit px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Food Recommendations */}
      <section>
        <h2 className="font-headline text-2xl sm:text-[28px] text-light-on-surface mb-6">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fallbackRelated.map((rel) => (
            <FoodCard
              key={rel.id}
              item={rel}
              isWishlisted={wishlistIds.includes(rel.id)}
              onOpenDetails={onOpenDishDetails}
              onAddToCart={(it) => onAddToCart(it)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
