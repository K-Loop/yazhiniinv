import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { toast } from 'sonner';
import logoImg from '../assets/yazhini-logo.png';
import { CATEGORIES } from '../data/categories';
import { BUSINESS_CONFIG } from '../data/business';
import { CategoryIcon } from './CategoryIcons';

export default function Navbar({
  activeSection,
  activeCategory,
  onSelectCategory,
  onScrollToSection,
  onOpenEnquiry,
}) {
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileInvitesOpen, setMobileInvitesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInstagramClick = () => {
    if (BUSINESS_CONFIG.instagramUrl) {
      window.open(BUSINESS_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info('Official Instagram profile link has not been provided yet.', {
      description: 'Jump to the Contact section below or open the quick WhatsApp enquiry modal.',
      action: {
        label: 'Enquire Now',
        onClick: () => onOpenEnquiry?.(),
      },
    });
  };

  const handleNavClick = (sectionId, resetCategory = false) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    if (resetCategory) {
      onSelectCategory?.('all');
    }
    onScrollToSection?.(sectionId);
  };

  const handleCategorySelect = (categoryId) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectCategory?.(categoryId);
    onScrollToSection?.('collection');
  };

  const navLinkClass = (isActive) =>
    `relative px-4 py-1.5 rounded-full text-[15px] font-medium transition-colors cursor-pointer ${
      isActive
        ? 'bg-[#800020] text-[#FFF8EB] shadow-[0_6px_16px_-6px_rgba(128,0,32,0.55)]'
        : 'text-[#5E372D] hover:text-[#800020]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FDF3E9]/92 backdrop-blur-md border-[#E5CEB2]/85 shadow-[0_6px_24px_-12px_rgba(128,0,32,0.12)]'
          : 'bg-[#FDF3E9]/95 border-[#EAD9C4]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 md:h-[88px] flex items-center justify-between gap-4">
        {/* Left: Original Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home', true);
          }}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#800020] rounded-lg"
          aria-label="Yazhini Cards & Prints Home"
        >
          <img
            src={logoImg}
            alt="Yazhini Cards & Prints"
            className="h-12 sm:h-14 md:h-[58px] w-auto object-contain"
          />
        </a>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
          {/* Home */}
          <button
            type="button"
            onClick={() => handleNavClick('home', true)}
            className={navLinkClass(activeSection === 'home')}
          >
            Home
          </button>

          {/* Invitations Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className="group inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-[#5E372D] hover:text-[#800020] transition-colors cursor-pointer"
            >
              <span className="relative">
                Invitations
                <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-[#C5A04B] transition-all duration-300 group-hover:w-full" />
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#800020] transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-80 z-50"
                >
                  <div className="rounded-2xl bg-[#FFFBF4] border border-[#E6D1B6] shadow-[0_20px_48px_-14px_rgba(128,0,32,0.18)] p-2.5">
                    {CATEGORIES.map((cat) => {
                      const isSelected = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategorySelect(cat.id)}
                          className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#FCE8DF] text-[#800020]'
                              : 'hover:bg-[#FDF3E9] text-[#4D2525]'
                          }`}
                        >
                          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#FDF3E9] border border-[#EAD9C4] text-[#800020] shrink-0">
                            <CategoryIcon id={cat.id} className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium leading-tight">{cat.name}</p>
                            <p className="text-[11px] text-[#6E473B] truncate mt-0.5">
                              {cat.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                    <div className="mt-1.5 pt-1.5 border-t border-[#EAD9C4]">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('all')}
                        className="w-full text-center py-2 text-xs font-semibold uppercase tracking-wider text-[#800020] hover:text-[#650019] cursor-pointer"
                      >
                        View All Collection Designs →
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* About */}
          <button
            type="button"
            onClick={() => handleNavClick('why-choose-us')}
            className={`group ${navLinkClass(activeSection === 'why-choose-us')}`}
          >
            About
            {activeSection !== 'why-choose-us' && (
              <span className="absolute left-4 right-4 bottom-1 h-[1.5px] scale-x-0 bg-[#C5A04B] transition-transform duration-300 origin-left group-hover:scale-x-100" />
            )}
          </button>

          {/* Gallery */}
          <button
            type="button"
            onClick={() => handleNavClick('collection')}
            className={`group ${navLinkClass(activeSection === 'collection')}`}
          >
            Gallery
            {activeSection !== 'collection' && (
              <span className="absolute left-4 right-4 bottom-1 h-[1.5px] scale-x-0 bg-[#C5A04B] transition-transform duration-300 origin-left group-hover:scale-x-100" />
            )}
          </button>

          {/* Contact */}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`group ${navLinkClass(activeSection === 'contact')}`}
          >
            Contact
            {activeSection !== 'contact' && (
              <span className="absolute left-4 right-4 bottom-1 h-[1.5px] scale-x-0 bg-[#C5A04B] transition-transform duration-300 origin-left group-hover:scale-x-100" />
            )}
          </button>
        </nav>

        {/* Right: Burgundy Instagram Follow Us Button + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={prefersReduced ? undefined : { scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={handleInstagramClick}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#720E20] hover:bg-[#650019] text-[#FFF8EB] px-5 py-2.5 text-sm font-medium shadow-[0_8px_20px_-8px_rgba(114,14,32,0.55)] transition-colors cursor-pointer"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow Us</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5CEB2] bg-[#FFFBF4] text-[#720E20] hover:bg-[#FCE8DF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-[#EAD9C4] bg-[#FFFBF4]"
          >
            <div className="px-4 py-5 space-y-2 max-h-[78vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => handleNavClick('home', true)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  activeSection === 'home' ? 'bg-[#800020] text-white' : 'text-[#4D2525] hover:bg-[#FDF3E9]'
                }`}
              >
                Home
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileInvitesOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-[#4D2525] hover:bg-[#FDF3E9]"
                >
                  <span>Invitations</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#800020] transition-transform ${
                      mobileInvitesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileInvitesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-3 mt-1 space-y-1"
                    >
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategorySelect(cat.id)}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#5E372D] hover:bg-[#FCE8DF]/70 text-left"
                        >
                          <CategoryIcon id={cat.id} className="w-4 h-4 text-[#800020]" />
                          <span>{cat.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('why-choose-us')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  activeSection === 'why-choose-us'
                    ? 'bg-[#800020] text-white'
                    : 'text-[#4D2525] hover:bg-[#FDF3E9]'
                }`}
              >
                About
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('collection')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  activeSection === 'collection'
                    ? 'bg-[#800020] text-white'
                    : 'text-[#4D2525] hover:bg-[#FDF3E9]'
                }`}
              >
                Gallery
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  activeSection === 'contact'
                    ? 'bg-[#800020] text-white'
                    : 'text-[#4D2525] hover:bg-[#FDF3E9]'
                }`}
              >
                Contact
              </button>

              <div className="pt-3 mt-2 border-t border-[#EAD9C4] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleInstagramClick}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#720E20] text-[#FFF8EB] px-4 py-2.5 text-sm font-medium"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Follow Us</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry?.();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#800020] text-[#800020] px-4 py-2.5 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
