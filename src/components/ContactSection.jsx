import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Instagram, MapPin, MessageCircle, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { BUSINESS_CONFIG } from '../data/business';
import { LotusCrest } from './DecorativeOrnaments';
import EnquiryForm from './EnquiryForm';

const ORDER_STEPS = [
  {
    step: '01',
    title: 'Choose Your Design',
    desc: 'Pick any card from our collection or share an inspiration palette for a custom suite.',
  },
  {
    step: '02',
    title: 'Personalise Proofs',
    desc: 'We typeset your Tamil & English wording, muhurtham details, and gold foil layout.',
  },
  {
    step: '03',
    title: 'Print & Tamil Nadu Delivery',
    desc: 'Finely printed on luxury cotton stock, inspected by hand, and shipped across Tamil Nadu.',
  },
];

export default function ContactSection({ onOpenEnquiry }) {
  const prefersReduced = useReducedMotion();

  const handleInstagram = () => {
    if (BUSINESS_CONFIG.instagramUrl) {
      window.open(BUSINESS_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info('Official Instagram profile URL has not been configured yet.', {
      description: 'Update src/data/business.js with your official handle and URL.',
    });
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden bg-transparent pt-4 pb-14 sm:pb-16 scroll-mt-24"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Ornament + Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-10"
        >
          <div className="flex justify-center mb-1.5">
            <LotusCrest className="w-10 h-6" />
          </div>
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="h-[1px] w-12 sm:w-28 bg-gradient-to-r from-transparent via-[#DFC178] to-[#C5A04B]" />
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#720E20] tracking-tight">
              Custom Enquiry &amp; Orders
            </h2>
            <span className="h-[1px] w-12 sm:w-28 bg-gradient-to-l from-transparent via-[#DFC178] to-[#C5A04B]" />
          </div>
          <p className="mt-2 text-sm sm:text-[15px] text-[#5E372D]">
            Personalised Tamil &amp; South Indian stationery crafted for your celebration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

          {/* Right Info Stack */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#FCE8DF] border border-[#EBCAB8] p-6 shadow-[0_10px_28px_-14px_rgba(128,0,32,0.1)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E473B]">
                Direct Channels
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#720E20]">
                Connect With Us
              </h3>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry?.()}
                  className="w-full flex items-center justify-between gap-3 rounded-xl bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] px-4 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4" />
                    <span>Quick WhatsApp Order Builder</span>
                  </span>
                  <span className="text-xs opacity-85">Open →</span>
                </button>

                <button
                  type="button"
                  onClick={handleInstagram}
                  className="w-full flex items-center justify-between gap-3 rounded-xl bg-[#FFFBF4] hover:bg-white border border-[#E2CCB2] text-[#720E20] px-4 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-[#800020]" />
                    <span>
                      {BUSINESS_CONFIG.instagramHandle
                        ? `Instagram (${BUSINESS_CONFIG.instagramHandle})`
                        : 'Follow Us on Instagram'}
                    </span>
                  </span>
                  <span className="text-xs text-[#6E473B]">Visit →</span>
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E5C6B7] space-y-2.5 text-xs sm:text-[13px] text-[#4D2525]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#800020] shrink-0" />
                  <span>{BUSINESS_CONFIG.shippingRegion}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#800020] shrink-0" />
                  <span>Secure protective packaging for bulk invitation orders</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFBF4] border border-[#EAD9C4] p-6">
              <h3 className="font-serif text-xl font-bold text-[#720E20] mb-4">
                How Custom Ordering Works
              </h3>
              <div className="space-y-4">
                {ORDER_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FCE8DF] border border-[#E5C6B7] text-xs font-bold text-[#800020] shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#720E20] flex items-center gap-1.5">
                        {item.title}
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#89945B]" />
                      </p>
                      <p className="text-xs text-[#5E372D] mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
