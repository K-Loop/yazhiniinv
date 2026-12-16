import { motion, useReducedMotion } from 'motion/react';
import { CATEGORIES } from '../data/categories';
import { CategoryIcon } from './CategoryIcons';

export default function CategoryBar({ activeCategory, onSelectCategory }) {
  const prefersReduced = useReducedMotion();

  const handleClick = (categoryId) => {
    const next = activeCategory === categoryId ? 'all' : categoryId;
    onSelectCategory(next);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
        className="rounded-2xl bg-[#FFFBF4] border border-[#EAD9C4] shadow-[0_14px_38px_-14px_rgba(128,0,32,0.12)] overflow-hidden"
      >
        <div className="flex lg:grid lg:grid-cols-6 overflow-x-auto scrollbar-hide divide-x divide-[#EAD9C4]/90">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleClick(category.id)}
                aria-pressed={isActive}
                className={`group relative min-w-[140px] sm:min-w-[155px] lg:min-w-0 flex-1 flex flex-col items-center justify-center gap-2.5 px-3 py-5 sm:py-5.5 text-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#800020] ${
                  isActive
                    ? 'bg-[#FCE8DF]/75'
                    : 'bg-transparent hover:bg-[#FDF3E9]'
                }`}
              >
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -3, scale: 1.06 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className={`transition-colors ${
                    isActive
                      ? 'text-[#800020]'
                      : 'text-[#800020]/90 group-hover:text-[#650019]'
                  }`}
                >
                  <CategoryIcon id={category.id} className="w-8 h-8 sm:w-9 sm:h-9" />
                </motion.div>

                <span
                  className={`text-xs sm:text-[13px] font-medium leading-tight max-w-[115px] transition-colors ${
                    isActive ? 'text-[#720E20] font-semibold' : 'text-[#4D2525]'
                  }`}
                >
                  {category.name}
                </span>

                {/* Active indicator underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryIndicator"
                    className="absolute bottom-0 inset-x-4 h-[3px] rounded-t-full bg-[#800020]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
