import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Instagram } from 'lucide-react';
import { toast } from 'sonner';
import { BUSINESS_CONFIG } from '../data/business';
import { BannerLotusArt } from './DecorativeOrnaments';

export default function PromotionalBanner({ onOpenEnquiry }) {
  const prefersReduced = useReducedMotion();

  const handleInstagram = () => {
    if (BUSINESS_CONFIG.instagramUrl) {
      window.open(BUSINESS_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info('Official Instagram URL is not connected yet.', {
      description: 'Send your personalised design request directly via our enquiry drawer.',
      action: {
        label: 'Open Enquiry',
        onClick: () => onOpenEnquiry?.(),
      },
    });
  };

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#78041B] via-[#860720] to-[#74041A] px-6 py-7 sm:px-10 sm:py-8 shadow-[0_18px_42px_-16px_rgba(114,14,32,0.5)]"
      >
        {/* Soft ambient decorative glow */}
        <div
          className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#C5A04B]/12 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Gold Lotus Illustration */}
          <div className="shrink-0">
            <BannerLotusArt className="w-20 h-14 sm:w-24 sm:h-16" />
          </div>

          {/* Center Script Typography + Subtitle */}
          <div className="text-center flex-1">
            <h2 className="font-script text-3xl sm:text-[38px] lg:text-[42px] leading-tight text-[#FFF8EB] font-normal tracking-wide">
              Let&apos;s Make Your Special Day More Memorable
            </h2>
            <p className="mt-1.5 text-sm text-[#F6E1D3]">
              Get in touch with us for personalised designs.
            </p>
          </div>

          {/* Right Cream Pill Instagram CTA */}
          <div className="shrink-0">
            <motion.button
              type="button"
              onClick={handleInstagram}
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FFF9F2] hover:bg-[#FCE8DF] text-[#78041B] px-6 py-3 text-sm font-semibold shadow-md transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Us on Instagram</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
