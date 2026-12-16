import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import logoImg from '../assets/yazhini-logo.png';
import { BUSINESS_CONFIG } from '../data/business';
import { LotusCrest } from './DecorativeOrnaments';

export default function Footer({ onScrollToSection, onOpenEnquiry }) {
  const handleInstagram = () => {
    if (BUSINESS_CONFIG.instagramUrl) {
      window.open(BUSINESS_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info('Official Instagram profile link has not been configured yet.', {
      description: 'Add your official URL in src/data/business.js or send a custom enquiry.',
    });
  };

  return (
    <footer className="relative z-10 bg-transparent border-t border-[#E8D5BD]/70 pt-10 pb-7">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-7 pb-8">
          {/* Left Logo + Thin Vertical Separator + Nav */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection?.('home');
              }}
              aria-label="Yazhini Cards & Prints Home"
              className="shrink-0"
            >
              <img
                src={logoImg}
                alt="Yazhini Cards & Prints"
                className="h-14 w-auto object-contain"
              />
            </a>

            <span
              className="hidden sm:block h-10 w-[1px] bg-[#E2C8A9]"
              aria-hidden="true"
            />

            <nav
              className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm font-medium text-[#5E372D]"
              aria-label="Footer navigation"
            >
              <button
                type="button"
                onClick={() => onScrollToSection?.('home')}
                className="hover:text-[#800020] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection?.('collection')}
                className="hover:text-[#800020] transition-colors cursor-pointer"
              >
                Invitations
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection?.('collection')}
                className="hover:text-[#800020] transition-colors cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection?.('contact')}
                className="hover:text-[#800020] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Right Shipping Info + Social Circles */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] text-[#5E372D]">
              <MapPin className="w-4 h-4 text-[#800020] shrink-0" />
              <span>{BUSINESS_CONFIG.shippingRegion}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleInstagram}
                aria-label="Yazhini Cards & Prints on Instagram"
                className="w-9 h-9 rounded-full bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenEnquiry?.()}
                aria-label="Enquire on WhatsApp"
                className="w-9 h-9 rounded-full bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Gold Rule with Centered Lotus Emblem */}
        <div className="relative flex items-center justify-center my-2">
          <div className="w-full h-[1px] bg-[#E5CEB2]" />
          <div className="absolute bg-[#FDF3E9] px-3">
            <LotusCrest className="w-9 h-5.5" />
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6E473B]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            <span>Designed with</span>
            <span className="text-[#800020]" aria-label="love">
              &#9829;
            </span>
            <span>for your special moments</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
