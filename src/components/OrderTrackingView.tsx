import {
  Bike,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Store,
  User,
} from 'lucide-react';
import { ORDER_TIMELINE_STEPS } from '../data/mockData';
import type { Order, RouteView } from '../types/foodie';
import { DishImage } from './DishImage';

interface OrderTrackingViewProps {
  order: Order;
  allOrders: Order[];
  onSelectOrder: (id: string) => void;
  onAdvanceStatus: (id: string) => void;
  onReorder: (order: Order) => void;
  onNavigate: (route: RouteView) => void;
}

export function OrderTrackingView({
  order,
  allOrders,
  onSelectOrder,
  onAdvanceStatus,
  onReorder,
  onNavigate,
}: OrderTrackingViewProps) {
  const currentStepIndex = Math.max(
    0,
    ORDER_TIMELINE_STEPS.findIndex((step) => step.status === order.status)
  );
  const progressRatio = currentStepIndex / (ORDER_TIMELINE_STEPS.length - 1);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium text-light-primary tabular-nums mb-1">
            Order {order.id} · {order.dateLabel}
          </p>
          <h1 className="font-headline text-3xl sm:text-[36px] text-light-on-surface">
            {order.status === 'Delivered' ? 'Order Delivered' : 'Track Your Order'}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-1">{order.etaLabel}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allOrders.length > 1 && (
            <select
              aria-label="Switch tracked order"
              value={order.id}
              onChange={(e) => onSelectOrder(e.target.value)}
              className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 text-sm font-medium text-light-on-surface cursor-pointer"
            >
              {allOrders.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.id} — {o.restaurantName}
                </option>
              ))}
            </select>
          )}

          {order.status !== 'Delivered' && (
            <button
              type="button"
              onClick={() => onAdvanceStatus(order.id)}
              className="px-4 py-2 rounded-full border border-light-primary text-light-primary text-xs font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Update Next Status
            </button>
          )}
        </div>
      </div>

      {/* 5-Step Status Timeline */}
      <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {ORDER_TIMELINE_STEPS.map((step, idx) => {
            const done = idx <= currentStepIndex;
            const current = idx === currentStepIndex;
            return (
              <div key={step.status} className="flex md:flex-col items-start md:items-center gap-3 md:text-center relative">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    current
                      ? 'bg-light-primary text-white ring-4 ring-light-primary-container'
                      : done
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <span className="text-xs font-semibold tabular-nums">{idx + 1}</span>
                  )}
                </div>
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      done ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-light-on-surface-variant mt-0.5">{step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Route progress bar */}
        <div className="mt-8 pt-6 border-t border-light-outline-variant/30">
          <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-orange to-light-primary transition-all duration-500"
              style={{ width: `${Math.max(12, progressRatio * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-light-on-surface-variant mt-2">
            <span>{order.restaurantName}</span>
            <span className="font-semibold text-light-primary">{order.status}</span>
            <span>Your Doorstep</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Route Visual & Partner Details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="rounded-2xl bg-brand-cream border border-light-primary/30 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline text-xl text-light-on-surface">Austin Delivery Route</h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary">
                <Clock className="w-3.5 h-3.5" />
                {order.etaLabel}
              </span>
            </div>

            {/* Clean Stylized SVG Map */}
            <div className="rounded-xl bg-[#F4ECE1] border border-light-outline-variant/50 overflow-hidden">
              <svg viewBox="0 0 600 220" className="w-full h-auto block" role="img" aria-label="Delivery route from restaurant to customer address">
                <rect width="600" height="220" fill="#F4ECE1" />
                {/* Streets */}
                <path d="M0 60 H600 M0 120 H600 M0 180 H600 M120 0 V220 M260 0 V220 M420 0 V220 M520 0 V220" stroke="#E5DACB" strokeWidth="6" />
                <path d="M40 185 Q180 120 260 115 T520 65" fill="none" stroke="#E2BFB2" strokeWidth="8" strokeLinecap="round" strokeDasharray="10 8" />
                {/* Traveled path */}
                <path
                  d="M40 185 Q180 120 260 115 T520 65"
                  fill="none"
                  stroke="#A33900"
                  strokeWidth="6"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray={`${Math.max(10, progressRatio * 100)} 100`}
                />
                {/* Restaurant pin */}
                <circle cx="40" cy="185" r="10" fill="#1C1C18" />
                <circle cx="40" cy="185" r="4" fill="#FFFFFF" />
                <text x="58" y="190" fill="#1C1C18" fontSize="12" fontWeight="600" fontFamily="Instrument Sans, sans-serif">
                  {order.restaurantName}
                </text>
                {/* Courier marker */}
                {progressRatio > 0 && progressRatio < 1 && (
                  <g transform={`translate(${40 + progressRatio * 480}, ${185 - progressRatio * 120})`}>
                    <circle r="13" fill="#F66018" />
                    <circle r="6" fill="#FFFFFF" />
                  </g>
                )}
                {/* Destination pin */}
                <circle cx="520" cy="65" r="11" fill="#15803D" />
                <circle cx="520" cy="65" r="4.5" fill="#FFFFFF" />
                <text x="415" y="45" fill="#14532D" fontSize="12" fontWeight="600" fontFamily="Instrument Sans, sans-serif">
                  Delivery Address
                </text>
              </svg>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-light-primary text-xs font-semibold">
                <Store className="w-4 h-4" />
                <span>Restaurant</span>
              </div>
              <p className="text-base font-semibold text-light-on-surface">{order.restaurantName}</p>
              <p className="text-xs text-light-on-surface-variant flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>{order.addressLabel}</span>
              </p>
            </section>

            <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-2 text-light-primary text-xs font-semibold">
                <Bike className="w-4 h-4" />
                <span>Delivery Partner</span>
              </div>
              <p className="text-base font-semibold text-light-on-surface flex items-center gap-1.5">
                <User className="w-4 h-4 text-light-on-surface-variant" />
                {order.courierName}
              </p>
              <p className="text-xs text-light-on-surface-variant">{order.courierVehicle}</p>
              <p className="text-xs text-light-primary font-medium flex items-center gap-1 tabular-nums">
                <Phone className="w-3.5 h-3.5" />
                {order.courierPhone}
              </p>
            </section>
          </div>
        </div>

        {/* Right: Ordered Food Details */}
        <aside className="lg:col-span-5 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-2xl text-light-on-surface">Ordered Items</h2>

          <ul className="flex flex-col gap-3">
            {order.items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-light-surface-container-low shrink-0">
                  <DishImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-light-on-surface truncate">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-xs text-light-on-surface-variant truncate">
                    {item.customizationSummary}
                  </p>
                </div>
                <span className="text-sm font-semibold text-light-on-surface tabular-nums">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="flex flex-col gap-2 text-sm border-t border-light-outline-variant/30 pt-4">
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Subtotal</dt>
              <dd className="tabular-nums">${order.subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-light-on-surface-variant">Delivery</dt>
              <dd className="tabular-nums">
                {order.deliveryFee === 0 ? 'Free' : `$${order.deliveryFee.toFixed(2)}`}
              </dd>
            </div>
            {order.tax > 0 && (
              <div className="flex justify-between">
                <dt className="text-light-on-surface-variant">Tax</dt>
                <dd className="tabular-nums">${order.tax.toFixed(2)}</dd>
              </div>
            )}
            {order.discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Discount</dt>
                <dd className="tabular-nums">-${order.discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-light-outline-variant/30 font-semibold text-light-on-surface">
              <dt>Paid via {order.paymentLabel}</dt>
              <dd className="font-headline text-xl tabular-nums">${order.total.toFixed(2)}</dd>
            </div>
          </dl>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => onReorder(order)}
              className="flex-1 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              Reorder Meal
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="flex-1 py-2.5 rounded-full border border-light-outline-variant text-light-on-surface text-xs font-semibold hover:border-light-primary cursor-pointer"
            >
              All Orders
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
