import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';
import { FloralCornerWatermark, LotusCrest } from './DecorativeOrnaments';

export default function Hero({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 36]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-transparent pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-8 lg:pb-20 scroll-mt-24"
    >
      {/* Subtle floral corner watermark on bottom-left */}
      <FloralCornerWatermark className="pointer-events-none absolute -left-8 -bottom-4 w-56 h-56 sm:w-72 sm:h-72 select-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
          {/* Left Content Column */}
          <div className="lg:col-span-6 relative z-20 py-2 sm:py-4 lg:pr-4">
            {/* Eyebrow */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1px] w-5 bg-[#C5A04B]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#6E473B] uppercase">
                {BUSINESS_CONFIG.tagline}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
              className="font-serif text-[34px] sm:text-[44px] xl:text-[50px] font-bold leading-[1.13] tracking-[-0.01em] text-[#720E20]"
            >
              Wedding Invitations |
              <br />
              Tamil | South Indian
            </motion.h1>

            {/* Supporting Line with Lotus Icon */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="mt-5 flex items-center gap-2.5 text-[#5E372D]"
            >
              <LotusCrest className="w-7 h-5 shrink-0" />
              <p className="text-[15px] sm:text-[17px] font-normal">
                Custom Invitations for your special day
              </p>
            </motion.div>

            {/* Primary CTA */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="mt-7"
            >
              <motion.button
                type="button"
                onClick={() => onOpenEnquiry?.()}
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-3 rounded-full bg-[#7A051D] hover:bg-[#650019] text-[#FFF8EB] px-6 sm:px-7 py-3.5 text-sm sm:text-[15px] font-medium shadow-[0_12px_28px_-10px_rgba(114,14,32,0.55)] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 -rotate-12 opacity-95" />
                <span>DM for designs &amp; orders</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </motion.div>

            {/* Shipping Info */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: 'easeOut' }}
              className="mt-5 inline-flex items-center gap-2 text-xs sm:text-[13px] text-[#5E372D]"
            >
              <MapPin className="w-4 h-4 text-[#800020] shrink-0" />
              <span>{BUSINESS_CONFIG.shippingRegion}</span>
            </motion.div>
          </div>

          {/* Right Hero Photography with Organic Curved Gold Arc */}
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ y: imageY }}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: 'inset(0 0 0 12%)', scale: 1.02 }
              }
              animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)', scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl lg:rounded-l-[160px] lg:rounded-r-2xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(114,14,32,0.22)]"
            >
              <img
                src="/images/hero/hero-banner.png"
                alt="Luxury ivory South Indian wedding invitation card with gold temple illustration, burgundy lotus envelope, jasmine flowers, and brass oil lamp"
                className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover object-center"
              />

              {/* Soft left cream feather so photo melts gently into ivory background */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FDF3E9]/85 via-[#FDF3E9]/30 to-transparent"
                aria-hidden="true"
              />

              {/* Animated Antique Gold Curve tracing the left edge */}
              <svg
                viewBox="0 0 160 440"
                fill="none"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 h-full w-32 z-10"
                aria-hidden="true"
              >
                <motion.path
                  d="M150 6C52 92 14 235 48 434"
                  stroke="#C5A04B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 1.2, delay: 0.25, ease: 'easeInOut' }}
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
