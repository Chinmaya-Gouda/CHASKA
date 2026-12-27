import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { COUPONS } from '../data/mockData';
import type { CartItem, CouponCode, RouteView } from '../types/foodie';
import { DishImage } from './DishImage';

interface CartViewProps {
  cart: CartItem[];
  appliedCoupon: CouponCode | null;
  totals: { subtotal: number; deliveryFee: number; discount: number; tax: number; total: number };
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onOpenDishDetails: (id: string) => void;
  onNavigate: (route: RouteView) => void;
}

export function CartView({
  cart,
  appliedCoupon,
  totals,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onOpenDishDetails,
  onNavigate,
}: CartViewProps) {
  const [couponInput, setCouponInput] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = onApplyCoupon(couponInput);
    if (ok) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-headline text-3xl text-light-on-surface">Your cart is empty</h1>
        <p className="text-sm text-light-on-surface-variant max-w-md">
          Explore neighborhood dishes from Spice Route Kitchen, Bella Napoli Woodfired, Madras Pavilion, and more.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="mt-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 cursor-pointer"
        >
          Browse Menu
        </button>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="font-headline text-3xl sm:text-[36px] text-light-on-surface">
          Shopping Cart
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1 tabular-nums">
          {cart.reduce((s, c) => s + c.quantity, 0)} items selected · Free delivery on orders over $35
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Line items */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          {cart.map((item) => (
            <article
              key={item.key}
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => onOpenDishDetails(item.itemId)}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-light-surface-container-low shrink-0 cursor-pointer"
                >
                  <DishImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </button>
                <div className="min-w-0 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => onOpenDishDetails(item.itemId)}
                    className="text-left text-base font-semibold text-light-on-surface hover:text-light-primary truncate cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <p className="text-xs text-light-on-surface-variant">{item.restaurantName}</p>
                  <p className="text-xs text-light-primary font-medium">{item.customizationSummary}</p>
                  <p className="text-sm font-semibold text-light-on-surface tabular-nums mt-0.5">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-light-outline-variant/25 shrink-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-low p-1">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.key, -1)}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.key, 1)}
                    aria-label={`Increase ${item.name} quantity`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="w-16 text-right text-sm font-semibold text-light-on-surface tabular-nums">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.key)}
                  aria-label={`Remove ${item.name}`}
                  className="p-2 rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/60 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* Order Summary */}
        <aside className="lg:col-span-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-5 lg:sticky lg:top-24">
          <h2 className="font-headline text-2xl text-light-on-surface">Order Summary</h2>

          {/* Coupon Form */}
          <div className="flex flex-col gap-2">
            <form onSubmit={handleApply} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 text-light-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-low pl-9 pr-3 py-2 text-sm font-mono uppercase"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl border border-light-primary text-light-primary text-xs font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
              >
                Apply
              </button>
            </form>

            {appliedCoupon ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-success-container text-on-success-container text-xs font-medium">
                <span>
                  <strong className="font-mono">{appliedCoupon.code}</strong> applied
                </span>
                <button
                  type="button"
                  onClick={onRemoveCoupon}
                  aria-label="Remove coupon"
                  className="p-0.5 hover:opacity-75 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 text-[11px] text-light-on-surface-variant">
                <span>Try:</span>
                {COUPONS.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => onApplyCoupon(c.code)}
                    className="font-mono font-medium text-light-primary hover:underline cursor-pointer"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Breakdown */}
          <dl className="flex flex-col gap-2.5 text-sm border-t border-light-outline-variant/30 pt-4">
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Subtotal</dt>
              <dd className="font-medium text-light-on-surface tabular-nums">
                ${totals.subtotal.toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Delivery charges</dt>
              <dd className="font-medium text-light-on-surface tabular-nums">
                {totals.deliveryFee === 0 ? 'Free' : `$${totals.deliveryFee.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Taxes (8.25%)</dt>
              <dd className="font-medium text-light-on-surface tabular-nums">
                ${totals.tax.toFixed(2)}
              </dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Discount</dt>
                <dd className="font-semibold tabular-nums">-${totals.discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between pt-3 mt-1 border-t border-light-outline-variant/40 text-base font-semibold text-light-on-surface">
              <dt>Total Amount</dt>
              <dd className="font-headline text-xl tabular-nums">${totals.total.toFixed(2)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-center text-xs font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            + Add more dishes
          </button>
        </aside>
      </div>
    </main>
  );
}
