/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthModal } from './components/AuthModal';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { FoodDetailsView } from './components/FoodDetailsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { InfoPageView } from './components/InfoPageView';
import { MenuView } from './components/MenuView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ProfileView } from './components/ProfileView';
import { RestaurantsView } from './components/RestaurantsView';
import { ToastStack } from './components/Toast';
import { useFoodieStore } from './hooks/useFoodieStore';

export default function App() {
  const store = useFoodieStore();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        route={store.route}
        user={store.user}
        cartCount={store.cartCount}
        wishlistCount={store.wishlistIds.length}
        currentLocation={store.currentLocation}
        searchQuery={store.searchQuery}
        onSearchChange={store.setSearchQuery}
        onLocationChange={store.setLocation}
        onNavigate={store.navigate}
        onOpenAuth={(mode) => {
          store.setAuthMode(mode);
          store.setAuthModalOpen(true);
        }}
        onLogout={store.logout}
      />

      {store.route === 'home' && (
        <HomeView
          currentLocation={store.currentLocation}
          searchQuery={store.searchQuery}
          wishlistIds={store.wishlistIds}
          favoriteRestaurantIds={store.favoriteRestaurantIds}
          onLocationChange={store.setLocation}
          onSearchChange={store.setSearchQuery}
          onNavigate={store.navigate}
          onSelectCategory={store.openMenuWithCategory}
          onOpenRestaurant={store.openMenuForRestaurant}
          onOpenDishDetails={store.openDishDetails}
          onAddToCart={(item) => store.addToCart(item)}
          onToggleWishlist={store.toggleWishlist}
          onToggleFavoriteRestaurant={store.toggleFavoriteRestaurant}
        />
      )}

      {store.route === 'menu' && (
        <MenuView
          searchQuery={store.searchQuery}
          categoryFilter={store.menuCategoryFilter}
          restaurantFilter={store.menuRestaurantFilter}
          wishlistIds={store.wishlistIds}
          onSearchChange={store.setSearchQuery}
          onCategoryChange={store.setMenuCategoryFilter}
          onRestaurantChange={store.setMenuRestaurantFilter}
          onOpenDishDetails={store.openDishDetails}
          onAddToCart={(item) => store.addToCart(item)}
          onToggleWishlist={store.toggleWishlist}
        />
      )}

      {store.route === 'details' && (
        <FoodDetailsView
          item={store.selectedDish}
          wishlistIds={store.wishlistIds}
          defaultReviewerName={store.user.fullName}
          onBack={() => store.navigate('menu')}
          onOpenRestaurant={store.openMenuForRestaurant}
          onOpenDishDetails={store.openDishDetails}
          onAddToCart={store.addToCart}
          onToggleWishlist={store.toggleWishlist}
        />
      )}

      {store.route === 'restaurants' && (
        <RestaurantsView
          favoriteRestaurantIds={store.favoriteRestaurantIds}
          onOpenRestaurant={store.openMenuForRestaurant}
          onToggleFavorite={store.toggleFavoriteRestaurant}
        />
      )}

      {store.route === 'cart' && (
        <CartView
          cart={store.cart}
          appliedCoupon={store.appliedCoupon}
          totals={store.cartTotals}
          onUpdateQty={store.updateCartQty}
          onRemoveItem={store.removeFromCart}
          onApplyCoupon={store.applyCoupon}
          onRemoveCoupon={store.removeCoupon}
          onOpenDishDetails={store.openDishDetails}
          onNavigate={store.navigate}
        />
      )}

      {store.route === 'checkout' && (
        <CheckoutView
          user={store.user}
          addresses={store.addresses}
          cart={store.cart}
          totals={store.cartTotals}
          onNavigate={store.navigate}
          onPlaceOrder={store.placeOrder}
        />
      )}

      {store.route === 'tracking' && (
        <OrderTrackingView
          order={store.trackedOrder}
          allOrders={store.orders}
          onSelectOrder={store.openTracking}
          onAdvanceStatus={store.advanceOrderStatus}
          onReorder={store.reorder}
          onNavigate={store.navigate}
        />
      )}

      {store.route === 'profile' && (
        <ProfileView
          user={store.user}
          addresses={store.addresses}
          paymentMethods={store.paymentMethods}
          wishlistItems={store.wishlistItems}
          orders={store.orders}
          activeSection={store.activeProfileSection}
          onSelectSection={store.setActiveProfileSection}
          onUpdateProfile={store.updateProfile}
          onAddAddress={store.addAddress}
          onSetDefaultAddress={store.setDefaultAddress}
          onDeleteAddress={store.deleteAddress}
          onAddPaymentMethod={store.addPaymentMethod}
          onSetPrimaryPayment={store.setPrimaryPaymentMethod}
          onDeletePayment={store.deletePaymentMethod}
          onAddToCart={(item) => store.addToCart(item)}
          onToggleWishlist={store.toggleWishlist}
          onOpenTracking={store.openTracking}
          onReorder={store.reorder}
          onLogout={store.logout}
        />
      )}

      {(store.route === 'about' ||
        store.route === 'contact' ||
        store.route === 'faq' ||
        store.route === 'privacy' ||
        store.route === 'terms') && (
        <InfoPageView
          page={store.route}
          onNavigate={store.navigate}
          onNotify={(msg) => store.showToast(msg, 'success')}
        />
      )}

      <Footer
        onNavigate={store.navigate}
        onSocialClick={(network) =>
          store.showToast(`Follow FoodieHub on ${network} @foodiehub.atx`, 'info')
        }
      />

      <AuthModal
        open={store.authModalOpen}
        mode={store.authMode}
        defaultEmail={store.user.email}
        defaultName={store.user.fullName}
        onModeChange={store.setAuthMode}
        onClose={() => store.setAuthModalOpen(false)}
        onSubmit={store.signIn}
      />

      <ToastStack toasts={store.toasts} onDismiss={store.dismissToast} />
    </div>
  );
}
