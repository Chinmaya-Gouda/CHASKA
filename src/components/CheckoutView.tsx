import { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Building2,
  CreditCard,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { PlaceOrderPayload } from '../hooks/useFoodieStore';
import type { Address, CartItem, RouteView, UserProfile } from '../types/foodie';

interface CheckoutViewProps {
  user: UserProfile;
  addresses: Address[];
  cart: CartItem[];
  totals: { subtotal: number; deliveryFee: number; discount: number; tax: number; total: number };
  onNavigate: (route: RouteView) => void;
  onPlaceOrder: (payload: PlaceOrderPayload) => void;
}

type CheckoutPaymentKind = 'upi' | 'card' | 'cod' | 'netbanking';

const PAYMENT_OPTIONS: {
  id: CheckoutPaymentKind;
  title: string;
  subtitle: string;
  icon: typeof Smartphone;
}[] = [
  { id: 'upi', title: 'UPI', subtitle: 'Pay instantly via maya.lin@okaxis or any UPI app', icon: Smartphone },
  { id: 'card', title: 'Credit / Debit Card', subtitle: 'Visa ending in 4821 or new card', icon: CreditCard },
  { id: 'cod', title: 'Cash on Delivery', subtitle: 'Pay directly when your meal arrives', icon: Banknote },
  { id: 'netbanking', title: 'Net Banking', subtitle: 'Direct transfer from supported banks', icon: Building2 },
];

export function CheckoutView({
  user,
  addresses,
  cart,
  totals,
  onNavigate,
  onPlaceOrder,
}: CheckoutViewProps) {
  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];
  const [customerName, setCustomerName] = useState(user.fullName);
  const [customerPhone, setCustomerPhone] = useState(user.phone);
  const [address, setAddress] = useState(defaultAddr?.street ?? '');
  const [city, setCity] = useState('Austin, TX');
  const [pincode, setPincode] = useState('78701');
  const [instructions, setInstructions] = useState(defaultAddr?.instructions ?? '');
  const [paymentKind, setPaymentKind] = useState<CheckoutPaymentKind>('upi');
  const [upiHandle, setUpiHandle] = useState('maya.lin@okaxis');

  if (cart.length === 0) {
    return (
      <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center flex flex-col items-center gap-3">
        <h1 className="font-headline text-3xl text-light-on-surface">Nothing to checkout yet</h1>
        <p className="text-sm text-light-on-surface-variant">Add dishes to your cart before placing an order.</p>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="mt-2 px-6 py-2.5 rounded-full bg-light-primary text-white text-sm font-semibold cursor-pointer"
        >
          Go to Menu
        </button>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentLabel =
      paymentKind === 'upi'
        ? `${upiHandle || 'UPI'} (UPI)`
        : paymentKind === 'card'
        ? 'Visa ending in 4821'
        : paymentKind === 'cod'
        ? 'Cash on Delivery'
        : 'Net Banking Transfer';
    onPlaceOrder({
      customerName,
      customerPhone,
      address,
      city,
      pincode,
      instructions,
      paymentLabel,
    });
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={() => onNavigate('cart')}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-surface-variant hover:text-light-primary mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Cart</span>
      </button>

      <h1 className="font-headline text-3xl sm:text-[36px] text-light-on-surface mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Delivery & Payment */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Saved Address Quick Picker */}
          <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-5">
            <h2 className="font-headline text-2xl text-light-on-surface">Delivery Details</h2>

            {addresses.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setAddress(addr.street);
                      setInstructions(addr.instructions ?? '');
                    }}
                    className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
                      address === addr.street
                        ? 'border-light-primary bg-light-primary-container text-light-on-primary-container'
                        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface'
                    }`}
                  >
                    Use {addr.label}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">Customer Name</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-semibold text-light-on-surface-variant">Delivery Address</span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address, apartment, suite"
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">City</span>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">Pincode / ZIP</span>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-semibold text-light-on-surface-variant">
                  Delivery Instructions (Optional)
                </span>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Gate code, drop-off preference, contactless delivery..."
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
                />
              </label>
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-2xl text-light-on-surface">Payment Method</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PAYMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = paymentKind === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentKind(opt.id)}
                    className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary bg-light-primary-container/50'
                        : 'border-light-outline-variant/50 bg-light-surface-container-low hover:border-light-primary/60'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        active ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-light-on-surface">{opt.title}</p>
                      <p className="text-xs text-light-on-surface-variant mt-0.5">{opt.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {paymentKind === 'upi' && (
              <label className="flex flex-col gap-1 max-w-sm pt-2">
                <span className="text-xs font-semibold text-light-on-surface-variant">UPI ID</span>
                <input
                  type="text"
                  value={upiHandle}
                  onChange={(e) => setUpiHandle(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-sm"
                />
              </label>
            )}
          </section>
        </div>

        {/* Right: Summary & Place Order */}
        <aside className="lg:col-span-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4 lg:sticky lg:top-24">
          <h2 className="font-headline text-2xl text-light-on-surface">Order Summary</h2>

          <ul className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
            {cart.map((item) => (
              <li key={item.key} className="flex justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-light-on-surface truncate">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-xs text-light-on-surface-variant truncate">
                    {item.customizationSummary}
                  </p>
                </div>
                <span className="font-semibold text-light-on-surface tabular-nums shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="flex flex-col gap-2 text-sm border-t border-light-outline-variant/30 pt-4">
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Subtotal</dt>
              <dd className="tabular-nums">${totals.subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Delivery</dt>
              <dd className="tabular-nums">
                {totals.deliveryFee === 0 ? 'Free' : `$${totals.deliveryFee.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Taxes</dt>
              <dd className="tabular-nums">${totals.tax.toFixed(2)}</dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Discount</dt>
                <dd className="font-semibold tabular-nums">-${totals.discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between pt-3 mt-1 border-t border-light-outline-variant/40 text-base font-semibold text-light-on-surface">
              <dt>Total</dt>
              <dd className="font-headline text-2xl tabular-nums">${totals.total.toFixed(2)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Place Order · ${totals.total.toFixed(2)}
          </button>

          <p className="text-xs text-light-on-surface-variant flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-success shrink-0" />
            <span>Safe &amp; verified checkout experience</span>
          </p>
        </aside>
      </form>
    </main>
  );
}
