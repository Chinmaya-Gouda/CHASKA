export type RouteView =
  | 'home'
  | 'menu'
  | 'details'
  | 'restaurants'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'profile'
  | 'about'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms';

export type ProfileSection =
  | 'personal-info'
  | 'my-orders'
  | 'order-history'
  | 'saved-addresses'
  | 'wishlist'
  | 'payment-methods';

export type OrderStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Food Preparing'
  | 'Out for Delivery'
  | 'Delivered';

export type FoodCategoryName =
  | 'Pizza'
  | 'Burgers'
  | 'Biryani'
  | 'Chinese'
  | 'South Indian'
  | 'North Indian'
  | 'Desserts'
  | 'Ice Cream'
  | 'Beverages'
  | 'Fast Food';

export interface FoodCategory {
  id: string;
  name: FoodCategoryName;
  image: string;
  itemCount: number;
}

export interface CustomizationOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  required?: boolean;
  options: CustomizationOption[];
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  isSignedIn: boolean;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  cityStateZip: string;
  instructions?: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  kind: 'card' | 'upi' | 'netbanking';
  title: string;
  subtitle: string;
  statusLabel: string;
  isPrimary: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  restaurantId: string;
  restaurantName: string;
  category: FoodCategoryName;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  description: string;
  image: string;
  isVeg: boolean;
  prepTime: string;
  rating: number;
  reviewCount: number;
  popularity: number;
  featured?: boolean;
  customizations: CustomizationGroup[];
  reviews: CustomerReview[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  categories: FoodCategoryName[];
  neighborhood: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  image: string;
  offerLabel?: string;
  tagline: string;
  specialtyDish: string;
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  restaurantId: string;
  restaurantName: string;
  price: number;
  quantity: number;
  image: string;
  customizationSummary: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  summary: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  dateLabel: string;
  etaLabel: string;
  addressLabel: string;
  customerName: string;
  customerPhone: string;
  deliveryInstructions?: string;
  courierName: string;
  courierPhone: string;
  courierVehicle: string;
  paymentLabel: string;
  isActive: boolean;
}

export interface CouponCode {
  code: string;
  description: string;
  percentOff?: number;
  freeDelivery?: boolean;
  maxDiscount?: number;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}
