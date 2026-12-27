import { useEffect, useState } from 'react';
import {
  CreditCard,
  Heart,
  History,
  LogOut,
  MapPin,
  Plus,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import type {
  Address,
  MenuItem,
  Order,
  PaymentMethod,
  ProfileSection,
  UserProfile,
} from '../types/foodie';
import { Avatar } from './Avatar';
import { DishImage } from './DishImage';

interface ProfileViewProps {
  user: UserProfile;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  wishlistItems: MenuItem[];
  orders: Order[];
  activeSection: ProfileSection;
  onSelectSection: (section: ProfileSection) => void;
  onUpdateProfile: (patch: Pick<UserProfile, 'fullName' | 'email' | 'phone'>) => void;
  onAddAddress: (addr: Omit<Address, 'id'>) => void;
  onSetDefaultAddress: (id: string) => void;
  onDeleteAddress: (id: string) => void;
  onAddPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  onSetPrimaryPayment: (id: string) => void;
  onDeletePayment: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onToggleWishlist: (id: string) => void;
  onOpenTracking: (orderId: string) => void;
  onReorder: (order: Order) => void;
  onLogout: () => void;
}

const SIDEBAR_ITEMS: { id: ProfileSection; label: string; icon: typeof User }[] = [
  { id: 'personal-info', label: 'Personal Information', icon: User },
  { id: 'my-orders', label: 'My Orders', icon: Truck },
  { id: 'order-history', label: 'Order History', icon: History },
  { id: 'saved-addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'payment-methods', label: 'Payment Methods', icon: CreditCard },
];

export function ProfileView({
  user,
  addresses,
  paymentMethods,
  wishlistItems,
  orders,
  activeSection,
  onSelectSection,
  onUpdateProfile,
  onAddAddress,
  onSetDefaultAddress,
  onDeleteAddress,
  onAddPaymentMethod,
  onSetPrimaryPayment,
  onDeletePayment,
  onAddToCart,
  onToggleWishlist,
  onOpenTracking,
  onReorder,
  onLogout,
}: ProfileViewProps) {
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('Austin, TX 78701');

  const [showPayForm, setShowPayForm] = useState(false);
  const [payKind, setPayKind] = useState<'card' | 'upi'>('card');
  const [payValue, setPayValue] = useState('');

  useEffect(() => {
    setFullName(user.fullName);
    setPhone(user.phone);
    setEmail(user.email);
  }, [user]);

  const activeOrder = orders.find((o) => o.isActive) ?? orders[0];
  const pastOrders = orders.filter((o) => o.id !== activeOrder?.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ fullName, phone, email });
  };

  const handleAddAddr = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim()) return;
    onAddAddress({
      label: addrLabel.trim() || 'Other',
      street: addrStreet.trim(),
      cityStateZip: addrCity.trim() || 'Austin, TX 78701',
      isDefault: addresses.length === 0,
    });
    setAddrStreet('');
    setShowAddrForm(false);
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payValue.trim()) return;
    onAddPaymentMethod({
      kind: payKind,
      title:
        payKind === 'card'
          ? `Card ending in ${payValue.replace(/\D/g, '').slice(-4) || '9012'}`
          : `${payValue.trim()} (UPI)`,
      subtitle: payKind === 'card' ? 'Saved card' : 'Instant bank transfer',
      statusLabel: payKind === 'upi' ? 'Verified' : 'Saved',
      isPrimary: false,
    });
    setPayValue('');
    setShowPayForm(false);
  };

  const jumpTo = (section: ProfileSection) => {
    onSelectSection(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Profile Sidebar (faithful to Stitch export) */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-4 pb-4 border-b border-light-outline-variant/30">
            <Avatar
              src={user.avatarUrl}
              name={user.fullName}
              className="w-16 h-16 border-2 border-light-primary"
            />
            <div className="min-w-0">
              <h1 className="font-headline text-[24px] leading-tight text-light-on-surface truncate">
                {user.fullName}
              </h1>
              <p className="text-sm text-light-on-surface-variant truncate">{user.email}</p>
            </div>
          </div>

          <nav aria-label="Profile sections" className="flex flex-col gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onLogout}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-light-error hover:bg-light-error-container mt-2 border-t border-light-outline-variant/30 pt-4 text-left cursor-pointer"
            >
              <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Right Content Sections (faithful to Stitch export) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Personal Information */}
          <form
            id="personal-info"
            onSubmit={handleSaveProfile}
            className="scroll-mt-24 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-headline text-[24px] leading-tight text-light-on-surface">
                Personal Information
              </h2>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full border border-light-outline-variant text-xs font-semibold text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                Save Changes
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">Full Name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-sm text-light-on-surface"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface-variant">Phone Number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-sm text-light-on-surface tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-semibold text-light-on-surface-variant">Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-sm text-light-on-surface"
                />
              </label>
            </div>
          </form>

          {/* My Orders & Order History */}
          <section
            id="my-orders"
            className="scroll-mt-24 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4"
          >
            <h2 className="font-headline text-[24px] leading-tight text-light-on-surface">
              My Orders &amp; History
            </h2>

            {activeOrder && (
              <div className="p-4 rounded-2xl border border-light-primary/40 bg-brand-cream flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums">
                      {activeOrder.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container text-xs font-medium">
                      {activeOrder.status}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-light-on-surface">
                    {activeOrder.restaurantName} · {activeOrder.summary}
                  </p>
                  <p className="text-sm text-light-on-surface-variant tabular-nums">
                    Total: ${activeOrder.total.toFixed(2)} · {activeOrder.etaLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTracking(activeOrder.id)}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 text-center whitespace-nowrap cursor-pointer"
                >
                  Track Order
                </button>
              </div>
            )}

            <div id="order-history" className="scroll-mt-24 flex flex-col gap-3">
              {pastOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-2xl border border-light-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                        {ord.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-xs font-medium">
                        {ord.status}
                      </span>
                    </div>
                    <p className="text-base font-semibold text-light-on-surface">
                      {ord.restaurantName} · {ord.summary}
                    </p>
                    <p className="text-sm text-light-on-surface-variant tabular-nums">
                      {ord.dateLabel} · ${ord.total.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onReorder(ord)}
                    className="px-5 py-2 rounded-full border border-light-outline-variant text-xs font-semibold text-light-on-surface hover:border-light-primary text-center whitespace-nowrap cursor-pointer"
                  >
                    Reorder
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Saved Addresses & Payment Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              id="saved-addresses"
              className="scroll-mt-24 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-light-on-surface">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:opacity-80 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/40 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-xs font-semibold ${
                        addr.isDefault ? 'text-light-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {addr.label} {addr.isDefault ? '(Default)' : ''}
                    </p>
                    <div className="flex items-center gap-2">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => onSetDefaultAddress(addr.id)}
                          className="text-[11px] font-semibold text-light-primary hover:underline cursor-pointer"
                        >
                          Set Default
                        </button>
                      )}
                      {addresses.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteAddress(addr.id)}
                          aria-label={`Delete ${addr.label} address`}
                          className="text-light-on-surface-variant hover:text-light-error cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-light-on-surface-variant">
                    {addr.street}, {addr.cityStateZip}
                  </p>
                </div>
              ))}

              {showAddrForm && (
                <form onSubmit={handleAddAddr} className="pt-2 flex flex-col gap-2">
                  <input
                    type="text"
                    required
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Label (Home, Office, Studio)"
                    className="rounded-lg border border-light-outline-variant bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={addrStreet}
                    onChange={(e) => setAddrStreet(e.target.value)}
                    placeholder="Street address"
                    className="rounded-lg border border-light-outline-variant bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    placeholder="City, State ZIP"
                    className="rounded-lg border border-light-outline-variant bg-white px-3 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-fit px-4 py-1.5 rounded-full bg-light-primary text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              )}
            </section>

            <section
              id="payment-methods"
              className="scroll-mt-24 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-light-on-surface">Payment Methods</h2>
                <button
                  type="button"
                  onClick={() => setShowPayForm((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:opacity-80 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/40 flex items-center justify-between gap-2"
                >
                  <span className="text-sm text-light-on-surface tabular-nums truncate">
                    {method.title}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {method.isPrimary ? (
                      <span className="text-xs font-semibold text-light-primary">Primary</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSetPrimaryPayment(method.id)}
                        className="text-xs font-medium text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                      >
                        Make Primary
                      </button>
                    )}
                    {paymentMethods.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeletePayment(method.id)}
                        aria-label={`Remove ${method.title}`}
                        className="text-light-on-surface-variant hover:text-light-error cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {showPayForm && (
                <form onSubmit={handleAddPayment} className="pt-2 flex flex-col gap-2">
                  <select
                    value={payKind}
                    onChange={(e) => setPayKind(e.target.value as 'card' | 'upi')}
                    className="rounded-lg border border-light-outline-variant bg-white px-3 py-1.5 text-xs"
                  >
                    <option value="card">Credit / Debit Card</option>
                    <option value="upi">UPI Handle</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={payValue}
                    onChange={(e) => setPayValue(e.target.value)}
                    placeholder={payKind === 'card' ? 'Last 4 digits (e.g. 9012)' : 'name@upi'}
                    className="rounded-lg border border-light-outline-variant bg-white px-3 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-fit px-4 py-1.5 rounded-full bg-light-primary text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Method
                  </button>
                </form>
              )}
            </section>
          </div>

          {/* Saved Wishlist */}
          <section
            id="wishlist"
            className="scroll-mt-24 bg-light-surface-container-lowest rounded-3xl border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4"
          >
            <h2 className="font-headline text-[24px] leading-tight text-light-on-surface">
              Saved Wishlist
            </h2>

            {wishlistItems.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant">
                No saved dishes yet. Tap the heart icon on any dish to keep it handy here.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-light-outline-variant/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-light-surface-container-low">
                        <DishImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-light-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-light-primary tabular-nums">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(item.id)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="p-1.5 rounded-full text-light-secondary hover:bg-light-error-container/60 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-light-secondary" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
