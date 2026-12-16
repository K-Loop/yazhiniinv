import { motion, useReducedMotion } from 'motion/react';
import { Gem, Headphones, Heart, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Gem,
    title: 'Premium Quality Designs',
    subtitle: 'Rich cotton paper & crisp foil finishes',
  },
  {
    icon: Heart,
    title: 'Traditional & Modern Styles',
    subtitle: 'South Indian heritage meets refined elegance',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable Delivery',
    subtitle: 'Carefully packed across Tamil Nadu',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    subtitle: 'Personalised guidance on wording & proofs',
  },
];

export default function WhyChooseUs() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 scroll-mt-24"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="rounded-2xl bg-[#FCE8DF] border border-[#F0D5C6] px-6 py-8 sm:px-9 sm:py-10 shadow-[0_12px_34px_-16px_rgba(128,0,32,0.1)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-0">
          {/* Left Label & Heading */}
          <div className="lg:col-span-4 lg:pr-7 lg:border-r lg:border-[#E5C6B7]">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6E473B]">
              Why Choose Us
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-bold leading-snug text-[#720E20]">
              Your Perfect
              <br />
              Invitation Partner
            </h2>
          </div>

          {/* Right 4 Feature Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5C6B7]">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  className="group flex flex-col items-center text-center px-3 py-4 sm:py-2"
                >
                  <div className="mb-3 flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF8EB]/70 border border-[#E8CBB9] text-[#800020] group-hover:bg-[#800020] group-hover:text-[#FFF8EB] transition-colors duration-300">
                    <Icon className="w-5 h-5 stroke-[1.85]" />
                  </div>
                  <h3 className="text-[13px] font-medium leading-snug text-[#4D2525] max-w-[130px]">
                    {feat.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
