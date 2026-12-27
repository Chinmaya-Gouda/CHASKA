import { useCallback, useEffect, useState } from 'react';
import {
  AUSTIN_LOCATIONS,
  COUPONS,
  INITIAL_ADDRESSES,
  INITIAL_CART,
  INITIAL_ORDERS,
  INITIAL_PAYMENT_METHODS,
  INITIAL_USER,
  INITIAL_WISHLIST_IDS,
  MENU_ITEMS,
  ORDER_TIMELINE_STEPS,
} from '../data/mockData';
import type {
  Address,
  CartItem,
  CouponCode,
  MenuItem,
  Order,
  PaymentMethod,
  ProfileSection,
  RouteView,
  ToastMessage,
  UserProfile,
} from '../types/foodie';

const STORAGE_KEY = 'foodiehub_state_v2';

interface PersistedState {
  user: UserProfile;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  wishlistIds: string[];
  favoriteRestaurantIds: string[];
  cart: CartItem[];
  orders: Order[];
  locationId: string;
  appliedCouponCode: string | null;
}

const DEFAULT_STATE: PersistedState = {
  user: INITIAL_USER,
  addresses: INITIAL_ADDRESSES,
  paymentMethods: INITIAL_PAYMENT_METHODS,
  wishlistIds: INITIAL_WISHLIST_IDS,
  favoriteRestaurantIds: ['spice-route'],
  cart: INITIAL_CART,
  orders: INITIAL_ORDERS,
  locationId: AUSTIN_LOCATIONS[0].id,
  appliedCouponCode: null,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      user: parsed.user ?? DEFAULT_STATE.user,
      addresses:
        Array.isArray(parsed.addresses) && parsed.addresses.length > 0
          ? parsed.addresses
          : DEFAULT_STATE.addresses,
      paymentMethods:
        Array.isArray(parsed.paymentMethods) && parsed.paymentMethods.length > 0
          ? parsed.paymentMethods
          : DEFAULT_STATE.paymentMethods,
      wishlistIds: Array.isArray(parsed.wishlistIds) ? parsed.wishlistIds : DEFAULT_STATE.wishlistIds,
      favoriteRestaurantIds: Array.isArray(parsed.favoriteRestaurantIds)
        ? parsed.favoriteRestaurantIds
        : DEFAULT_STATE.favoriteRestaurantIds,
      cart: Array.isArray(parsed.cart) ? parsed.cart : DEFAULT_STATE.cart,
      orders:
        Array.isArray(parsed.orders) && parsed.orders.length > 0
          ? parsed.orders
          : DEFAULT_STATE.orders,
      locationId: parsed.locationId ?? DEFAULT_STATE.locationId,
      appliedCouponCode: parsed.appliedCouponCode ?? null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface PlaceOrderPayload {
  customerName: string;
  customerPhone: string;
  address: string;
  city: string;
  pincode: string;
  instructions: string;
  paymentLabel: string;
}

export function useFoodieStore() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [route, setRoute] = useState<RouteView>('home');
  const [selectedDishId, setSelectedDishId] = useState<string>(MENU_ITEMS[0].id);
  const [activeProfileSection, setActiveProfileSection] = useState<ProfileSection>('personal-info');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<string>('All');
  const [menuRestaurantFilter, setMenuRestaurantFilter] = useState<string>('All');
  const [trackedOrderId, setTrackedOrderId] = useState<string>(INITIAL_ORDERS[0].id);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    const titles: Record<RouteView, string> = {
      home: 'FoodieHub — Delicious Food Delivered To Your Doorstep',
      menu: 'Menu — FoodieHub',
      details: 'Food Details — FoodieHub',
      restaurants: 'Restaurants — FoodieHub',
      cart: 'Shopping Cart — FoodieHub',
      checkout: 'Checkout — FoodieHub',
      tracking: 'Order Tracking — FoodieHub',
      profile: 'User Profile — FoodieHub',
      about: 'About Us — FoodieHub',
      contact: 'Contact Us — FoodieHub',
      faq: 'FAQ — FoodieHub',
      privacy: 'Privacy Policy — FoodieHub',
      terms: 'Terms and Conditions — FoodieHub',
    };
    document.title = titles[route];
  }, [route]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const navigate = useCallback((nextRoute: RouteView, section?: ProfileSection) => {
    setRoute(nextRoute);
    if (nextRoute === 'profile' && section) {
      setActiveProfileSection(section);
      window.setTimeout(() => {
        const el = document.getElementById(section);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openDishDetails = useCallback(
    (dishId: string) => {
      setSelectedDishId(dishId);
      navigate('details');
    },
    [navigate]
  );

  const openMenuWithCategory = useCallback(
    (category: string) => {
      setMenuCategoryFilter(category);
      setMenuRestaurantFilter('All');
      navigate('menu');
    },
    [navigate]
  );

  const openMenuForRestaurant = useCallback(
    (restaurantId: string) => {
      setMenuRestaurantFilter(restaurantId);
      setMenuCategoryFilter('All');
      navigate('menu');
    },
    [navigate]
  );

  const updateProfile = useCallback(
    (patch: Pick<UserProfile, 'fullName' | 'email' | 'phone'>) => {
      setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
      showToast('Personal information saved.');
    },
    [showToast]
  );

  const signIn = useCallback(
    (name: string, email: string) => {
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          fullName: name.trim() || prev.user.fullName,
          email: email.trim() || prev.user.email,
          isSignedIn: true,
        },
      }));
      setAuthModalOpen(false);
      showToast(`Signed in as ${name.trim() || 'Maya Lin'}.`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: { ...prev.user, isSignedIn: false } }));
    navigate('home');
    showToast('You have been logged out.', 'info');
  }, [navigate, showToast]);

  const setLocation = useCallback(
    (locationId: string) => {
      setState((prev) => ({ ...prev, locationId }));
      const found = AUSTIN_LOCATIONS.find((l) => l.id === locationId);
      if (found) showToast(`Delivery area set to ${found.label}.`, 'info');
    },
    [showToast]
  );

  const addAddress = useCallback(
    (addr: Omit<Address, 'id'>) => {
      const id = `addr-${Date.now()}`;
      setState((prev) => {
        const nextList = addr.isDefault
          ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
          : [...prev.addresses];
        return { ...prev, addresses: [...nextList, { ...addr, id }] };
      });
      showToast(`Saved "${addr.label}" address.`);
    },
    [showToast]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
      }));
      showToast('Default delivery address updated.');
    },
    [showToast]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      setState((prev) => {
        const remaining = prev.addresses.filter((a) => a.id !== id);
        if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
          remaining[0] = { ...remaining[0], isDefault: true };
        }
        return { ...prev, addresses: remaining };
      });
      showToast('Address removed.', 'info');
    },
    [showToast]
  );

  const addPaymentMethod = useCallback(
    (method: Omit<PaymentMethod, 'id'>) => {
      const id = `pay-${Date.now()}`;
      setState((prev) => {
        const updated = method.isPrimary
          ? prev.paymentMethods.map((p) => ({
              ...p,
              isPrimary: false,
              statusLabel: p.kind === 'upi' ? 'Verified' : 'Saved',
            }))
          : [...prev.paymentMethods];
        return { ...prev, paymentMethods: [...updated, { ...method, id }] };
      });
      showToast(`Added ${method.title}.`);
    },
    [showToast]
  );

  const setPrimaryPaymentMethod = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        paymentMethods: prev.paymentMethods.map((p) => ({
          ...p,
          isPrimary: p.id === id,
          statusLabel: p.id === id ? 'Primary' : p.kind === 'upi' ? 'Verified' : 'Saved',
        })),
      }));
      showToast('Primary payment method updated.');
    },
    [showToast]
  );

  const deletePaymentMethod = useCallback(
    (id: string) => {
      setState((prev) => {
        const remaining = prev.paymentMethods.filter((p) => p.id !== id);
        if (remaining.length > 0 && !remaining.some((p) => p.isPrimary)) {
          remaining[0] = { ...remaining[0], isPrimary: true, statusLabel: 'Primary' };
        }
        return { ...prev, paymentMethods: remaining };
      });
      showToast('Payment method removed.', 'info');
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (itemId: string) => {
      const item = MENU_ITEMS.find((m) => m.id === itemId);
      setState((prev) => {
        const exists = prev.wishlistIds.includes(itemId);
        const nextIds = exists
          ? prev.wishlistIds.filter((id) => id !== itemId)
          : [...prev.wishlistIds, itemId];
        return { ...prev, wishlistIds: nextIds };
      });
      if (item) {
        const wasSaved = state.wishlistIds.includes(itemId);
        showToast(
          wasSaved ? `Removed ${item.name} from wishlist.` : `Saved ${item.name} to wishlist.`,
          wasSaved ? 'info' : 'success'
        );
      }
    },
    [showToast, state.wishlistIds]
  );

  const toggleFavoriteRestaurant = useCallback(
    (restaurantId: string) => {
      const exists = state.favoriteRestaurantIds.includes(restaurantId);
      setState((prev) => ({
        ...prev,
        favoriteRestaurantIds: exists
          ? prev.favoriteRestaurantIds.filter((id) => id !== restaurantId)
          : [...prev.favoriteRestaurantIds, restaurantId],
      }));
      showToast(exists ? 'Removed from favorite restaurants.' : 'Added to favorite restaurants.', exists ? 'info' : 'success');
    },
    [showToast, state.favoriteRestaurantIds]
  );

  const addToCart = useCallback(
    (
      item: MenuItem | string,
      opts?: { quantity?: number; unitPrice?: number; customizationSummary?: string }
    ) => {
      const menuItem = typeof item === 'string' ? MENU_ITEMS.find((m) => m.id === item) : item;
      if (!menuItem) return;
      const qty = Math.max(1, opts?.quantity ?? 1);
      const summary = opts?.customizationSummary?.trim() || 'Standard preparation';
      const unitPrice = Number((opts?.unitPrice ?? menuItem.price).toFixed(2));
      const key = `${menuItem.id}::${summary}`;

      setState((prev) => {
        const existing = prev.cart.find((c) => c.key === key);
        const nextCart = existing
          ? prev.cart.map((c) => (c.key === key ? { ...c, quantity: c.quantity + qty } : c))
          : [
              ...prev.cart,
              {
                key,
                itemId: menuItem.id,
                name: menuItem.name,
                restaurantId: menuItem.restaurantId,
                restaurantName: menuItem.restaurantName,
                price: unitPrice,
                quantity: qty,
                image: menuItem.image,
                customizationSummary: summary,
              },
            ];
        return { ...prev, cart: nextCart };
      });
      showToast(`Added ${menuItem.name} to cart.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    }));
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((c) => c.key !== key),
      }));
      showToast('Item removed from cart.', 'info');
    },
    [showToast]
  );

  const applyCoupon = useCallback(
    (rawCode: string): boolean => {
      const code = rawCode.trim().toUpperCase();
      const found = COUPONS.find((c) => c.code === code);
      if (!found) {
        showToast('Invalid coupon. Try FOODIE20, AUSTIN10, or FREEDEL.', 'error');
        return false;
      }
      setState((prev) => ({ ...prev, appliedCouponCode: found.code }));
      showToast(`Coupon ${found.code} applied!`);
      return true;
    },
    [showToast]
  );

  const removeCoupon = useCallback(() => {
    setState((prev) => ({ ...prev, appliedCouponCode: null }));
    showToast('Coupon removed.', 'info');
  }, [showToast]);

  const appliedCoupon: CouponCode | null =
    COUPONS.find((c) => c.code === state.appliedCouponCode) ?? null;

  const subtotal = Number(
    state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  const baseDeliveryFee = state.cart.length === 0 ? 0 : subtotal >= 35 ? 0 : 2.99;
  const deliveryFee = appliedCoupon?.freeDelivery ? 0 : baseDeliveryFee;
  const rawDiscount = appliedCoupon?.percentOff ? (subtotal * appliedCoupon.percentOff) / 100 : 0;
  const discount = Number(
    (appliedCoupon?.maxDiscount ? Math.min(rawDiscount, appliedCoupon.maxDiscount) : rawDiscount).toFixed(2)
  );
  const tax = Number((Math.max(0, subtotal - discount) * 0.0825).toFixed(2));
  const total = Number((Math.max(0, subtotal - discount) + deliveryFee + tax).toFixed(2));

  const reorder = useCallback(
    (order: Order) => {
      setState((prev) => {
        const nextCart = [...prev.cart];
        order.items.forEach((orderItem) => {
          const idx = nextCart.findIndex((c) => c.key === orderItem.key);
          if (idx >= 0) {
            nextCart[idx] = { ...nextCart[idx], quantity: nextCart[idx].quantity + orderItem.quantity };
          } else {
            nextCart.push({ ...orderItem });
          }
        });
        return { ...prev, cart: nextCart };
      });
      showToast(`Items from ${order.id} added to cart.`);
      navigate('cart');
    },
    [navigate, showToast]
  );

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload) => {
      if (state.cart.length === 0) return;
      const totalCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
      const newOrderId = `#FH-${Math.floor(89500 + Math.random() * 900)}`;
      const now = new Date();
      const dateLabel = now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const eta = new Date(now.getTime() + 28 * 60000);
      const etaLabel = `Arriving by ${eta.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      })}`;

      const newOrder: Order = {
        id: newOrderId,
        restaurantId: state.cart[0].restaurantId,
        restaurantName: state.cart[0].restaurantName,
        summary: `${totalCount} ${totalCount === 1 ? 'Item' : 'Items'}`,
        items: [...state.cart],
        subtotal,
        deliveryFee,
        tax,
        discount,
        total,
        status: 'Order Placed',
        dateLabel,
        etaLabel,
        addressLabel: `${payload.address}, ${payload.city} ${payload.pincode}`.trim(),
        customerName: payload.customerName,
        customerPhone: payload.customerPhone,
        deliveryInstructions: payload.instructions,
        courierName: 'Diego Alvarez',
        courierPhone: '+1 (512) 555-0821',
        courierVehicle: 'Electric Bike · Austin Core',
        paymentLabel: payload.paymentLabel,
        isActive: true,
      };

      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        cart: [],
        appliedCouponCode: null,
      }));
      setTrackedOrderId(newOrderId);
      navigate('tracking');
      showToast(`Order ${newOrderId} placed successfully!`);
    },
    [deliveryFee, discount, navigate, showToast, state.cart, subtotal, tax, total]
  );

  const advanceOrderStatus = useCallback((orderId: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const idx = ORDER_TIMELINE_STEPS.findIndex((s) => s.status === ord.status);
        const nextIdx = Math.min(idx + 1, ORDER_TIMELINE_STEPS.length - 1);
        const nextStatus = ORDER_TIMELINE_STEPS[nextIdx].status;
        return {
          ...ord,
          status: nextStatus,
          isActive: nextStatus !== 'Delivered',
          etaLabel: nextStatus === 'Delivered' ? 'Delivered just now' : ord.etaLabel,
        };
      }),
    }));
  }, []);

  const openTracking = useCallback(
    (orderId: string) => {
      setTrackedOrderId(orderId);
      navigate('tracking');
    },
    [navigate]
  );

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentLocation =
    AUSTIN_LOCATIONS.find((l) => l.id === state.locationId) ?? AUSTIN_LOCATIONS[0];
  const wishlistItems = MENU_ITEMS.filter((item) => state.wishlistIds.includes(item.id));
  const trackedOrder = state.orders.find((o) => o.id === trackedOrderId) ?? state.orders[0];
  const selectedDish = MENU_ITEMS.find((m) => m.id === selectedDishId) ?? MENU_ITEMS[0];

  return {
    user: state.user,
    addresses: state.addresses,
    paymentMethods: state.paymentMethods,
    wishlistIds: state.wishlistIds,
    wishlistItems,
    favoriteRestaurantIds: state.favoriteRestaurantIds,
    cart: state.cart,
    cartCount,
    orders: state.orders,
    appliedCoupon,
    cartTotals: { subtotal, deliveryFee, discount, tax, total },
    currentLocation,
    route,
    selectedDish,
    activeProfileSection,
    setActiveProfileSection,
    searchQuery,
    setSearchQuery,
    menuCategoryFilter,
    setMenuCategoryFilter,
    menuRestaurantFilter,
    setMenuRestaurantFilter,
    trackedOrder,
    authModalOpen,
    setAuthModalOpen,
    authMode,
    setAuthMode,
    toasts,
    dismissToast,
    showToast,
    navigate,
    openDishDetails,
    openMenuWithCategory,
    openMenuForRestaurant,
    updateProfile,
    signIn,
    logout,
    setLocation,
    addAddress,
    setDefaultAddress,
    deleteAddress,
    addPaymentMethod,
    setPrimaryPaymentMethod,
    deletePaymentMethod,
    toggleWishlist,
    toggleFavoriteRestaurant,
    addToCart,
    updateCartQty,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    reorder,
    placeOrder,
    advanceOrderStatus,
    openTracking,
  };
}
