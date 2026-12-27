import { Camera, PlaySquare, Share2, Utensils } from 'lucide-react';
import type { RouteView } from '../types/foodie';

interface FooterProps {
  onNavigate: (route: RouteView) => void;
  onSocialClick: (network: string) => void;
}

export function Footer({ onNavigate, onSocialClick }: FooterProps) {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/40 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 w-fit cursor-pointer"
          >
            <span className="w-8 h-8 rounded-[8px] bg-light-primary text-light-on-primary flex items-center justify-center">
              <Utensils className="w-[18px] h-[18px]" aria-hidden="true" />
            </span>
            <span className="font-headline text-[24px] leading-none text-light-on-surface">
              FoodieHub
            </span>
          </button>
          <p className="text-sm text-light-on-surface-variant max-w-md leading-relaxed">
            Connecting food lovers with the finest neighborhood kitchens, delivering hot meals fast
            and fresh to your doorstep.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-base font-semibold text-light-on-surface">Company</h3>
          <ul className="flex flex-col gap-2 text-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="text-base font-semibold text-light-on-surface">Legal &amp; Social</h3>
          <ul className="flex flex-col gap-2 text-sm text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
            </li>
          </ul>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSocialClick('Instagram')}
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
            >
              <Camera className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => onSocialClick('Twitter')}
              aria-label="Twitter"
              className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
            >
              <Share2 className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => onSocialClick('YouTube')}
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary transition-colors cursor-pointer"
            >
              <PlaySquare className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-light-outline-variant/30 py-4 text-center text-xs font-medium text-light-on-surface-variant">
        © 2026 FoodieHub. All rights reserved.
      </div>
    </footer>
  );
}
