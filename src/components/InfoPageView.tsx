import { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { FAQ_ITEMS, IMAGES } from '../data/mockData';
import type { RouteView } from '../types/foodie';
import { DishImage } from './DishImage';

interface InfoPageViewProps {
  page: 'about' | 'contact' | 'faq' | 'privacy' | 'terms';
  onNavigate: (route: RouteView) => void;
  onNotify: (msg: string) => void;
}

export function InfoPageView({ page, onNavigate, onNotify }: InfoPageViewProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  if (page === 'about') {
    return (
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4">
            <h1 className="font-headline text-4xl text-light-on-surface">About FoodieHub</h1>
            <p className="text-base text-light-on-surface-variant leading-relaxed">
              FoodieHub partners directly with independent kitchens across Austin—from oak-fired pizza ovens in South Congress to slow-simmered curry pots downtown—delivering dishes hot and faithful to the chef&apos;s counter.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('restaurants')}
              className="w-fit px-6 py-2.5 rounded-full bg-light-primary text-white text-sm font-semibold cursor-pointer"
            >
              Meet Our Kitchens
            </button>
          </div>
          <div className="rounded-3xl overflow-hidden border border-light-outline-variant/40 aspect-[16/10] shadow-sm">
            <DishImage src={IMAGES.heroFeast} alt="Neighborhood dishes spread" className="w-full h-full object-cover" />
          </div>
        </div>
      </main>
    );
  }

  if (page === 'contact') {
    return (
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <h1 className="font-headline text-4xl text-light-on-surface">Contact Us</h1>
          <p className="text-sm text-light-on-surface-variant leading-relaxed">
            Questions about an order, restaurant partnership, or feedback? Our Austin support crew responds quickly.
          </p>
          <div className="flex flex-col gap-3 text-sm text-light-on-surface pt-2">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-light-primary" /> 742 Congress Ave, Austin, TX 78701</span>
            <span className="flex items-center gap-2 tabular-nums"><Phone className="w-4 h-4 text-light-primary" /> +1 (512) 555-0100</span>
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-light-primary" /> support@foodiehub.co</span>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onNotify('Message sent! Our support team will reply shortly.');
            setContactName('');
            setContactEmail('');
            setContactMsg('');
          }}
          className="md:col-span-7 rounded-3xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-6 shadow-sm flex flex-col gap-4"
        >
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your name"
            className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="Your email"
            className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
          />
          <textarea
            required
            rows={4}
            value={contactMsg}
            onChange={(e) => setContactMsg(e.target.value)}
            placeholder="How can we help?"
            className="rounded-xl border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="w-fit px-6 py-2.5 rounded-full bg-light-primary text-white text-sm font-semibold cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </main>
    );
  }

  if (page === 'faq') {
    return (
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-4">
        <h1 className="font-headline text-4xl text-light-on-surface mb-2">Frequently Asked Questions</h1>
        {FAQ_ITEMS.map((item, idx) => (
          <div
            key={item.q}
            className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/40 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-base font-semibold text-light-on-surface cursor-pointer"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-light-primary transition-transform ${
                  openFaq === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openFaq === idx && (
              <p className="px-5 pb-4 text-sm text-light-on-surface-variant leading-relaxed">
                {item.a}
              </p>
            )}
          </div>
        ))}
      </main>
    );
  }

  const isPrivacy = page === 'privacy';
  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-4">
      <h1 className="font-headline text-4xl text-light-on-surface">
        {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
      </h1>
      <p className="text-sm text-light-on-surface-variant leading-relaxed">
        {isPrivacy
          ? 'FoodieHub stores your profile preferences, saved addresses, wishlist, and order history locally in your browser for this demonstration experience. No personal details are sold or shared with external brokers.'
          : 'By placing an order on FoodieHub, you confirm your delivery address and preferred payment method are accurate. Promotional codes like FOODIE20, AUSTIN10, and FREEDEL apply before taxes and are subject to availability.'}
      </p>
    </main>
  );
}
