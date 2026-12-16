import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import { INVITATIONS } from '../data/invitations';
import { CATEGORIES } from '../data/categories';
import { FloralCornerWatermark, LotusCrest } from './DecorativeOrnaments';
import InvitationCard from './InvitationCard';

export default function Collection({ activeCategory, onSelectCategory, onPreviewItem }) {
  const prefersReduced = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const displayedItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    if (!activeCategory || activeCategory === 'all') {
      const baseList = showAll
        ? INVITATIONS
        : INVITATIONS.filter((item) => item.featuredHome).slice(0, 8);

      if (!q) return baseList;
      return INVITATIONS.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.palette.some((p) => p.toLowerCase().includes(q))
      );
    }

    const byCategory = INVITATIONS.filter((item) => item.category === activeCategory);
    if (!q) return byCategory;
    return byCategory.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.palette.some((p) => p.toLowerCase().includes(q))
    );
  }, [activeCategory, showAll, searchTerm]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  const handleViewMoreToggle = () => {
    if (activeCategory !== 'all') {
      onSelectCategory('all');
      setShowAll(true);
      return;
    }
    setShowAll((prev) => !prev);
  };

  return (
    <section
      id="collection"
      className="relative z-10 overflow-hidden bg-transparent pt-14 sm:pt-16 pb-14 sm:pb-16 scroll-mt-24"
    >
      {/* Subtle decorative watermarks matching reference */}
      <FloralCornerWatermark className="pointer-events-none hidden sm:block absolute -left-12 top-16 w-48 h-48 -rotate-12 select-none" />
      <FloralCornerWatermark className="pointer-events-none hidden sm:block absolute -right-12 top-20 w-52 h-52 scale-x-[-1] select-none" />
      <FloralCornerWatermark className="pointer-events-none hidden md:block absolute -left-10 bottom-4 w-48 h-48 rotate-45 select-none" />
      <FloralCornerWatermark className="pointer-events-none hidden md:block absolute -right-10 bottom-4 w-48 h-48 scale-x-[-1] -rotate-12 select-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Ornament + Title */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8 sm:mb-10"
        >
          <div className="flex justify-center mb-1.5">
            <LotusCrest className="w-10 h-6" />
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="h-[1px] w-14 sm:w-32 bg-gradient-to-r from-transparent via-[#DFC178] to-[#C5A04B]" />
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#720E20] tracking-tight">
              Our Collection
            </h2>
            <span className="h-[1px] w-14 sm:w-32 bg-gradient-to-l from-transparent via-[#DFC178] to-[#C5A04B]" />
          </div>

          <p className="mt-2 text-sm sm:text-[15px] text-[#5E372D]">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Beautiful designs for every celebration'}
          </p>

          {(activeCategory !== 'all' || showAll) && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {activeCategoryMeta && (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE8DF] border border-[#E5C9BA] px-4 py-1.5 text-xs font-medium text-[#720E20]">
                  <span>{activeCategoryMeta.name}</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="font-semibold text-[#800020] underline underline-offset-2 hover:text-[#650019] cursor-pointer"
                  >
                    Reset
                  </button>
                </span>
              )}

              {showAll && (
                <div className="relative w-64">
                  <Search className="w-3.5 h-3.5 text-[#800020]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search foil, ivory, gopuram..."
                    aria-label="Search invitation designs"
                    className="w-full rounded-full border border-[#E2CCB2] bg-[#FFFBF4] pl-9 pr-4 py-1.5 text-xs text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none focus:border-[#800020]"
                  />
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* 4-column desktop grid */}
        {displayedItems.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFBF4] border border-[#EAD9C4] p-8 text-center">
            <p className="font-serif text-lg font-semibold text-[#720E20]">
              No matching designs found
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                onSelectCategory('all');
              }}
              className="mt-3 rounded-full border border-[#800020]/40 text-[#720E20] px-5 py-1.5 text-xs font-medium hover:bg-[#FCE8DF] cursor-pointer"
            >
              Show Featured Designs
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              displayedItems.length === 3
                ? 'lg:grid-cols-3 max-w-4xl mx-auto'
                : 'lg:grid-cols-4'
            } gap-4 sm:gap-5`}
          >
            <AnimatePresence mode="popLayout">
              {displayedItems.map((item, idx) => (
                <InvitationCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onPreview={(selected) => onPreviewItem?.(selected, displayedItems)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Inline View More / Collapse CTA */}
        <div className="mt-9 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleViewMoreToggle}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#800020]/45 bg-transparent hover:bg-[#800020] text-[#720E20] hover:text-[#FFF8EB] px-7 py-2.5 text-sm font-medium transition-all duration-300 shadow-[0_4px_14px_-8px_rgba(128,0,32,0.2)] cursor-pointer"
          >
            {activeCategory !== 'all' ? (
              <>
                <span>View All {INVITATIONS.length} Designs</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </>
            ) : showAll ? (
              <>
                <span>Show Featured 8 Designs</span>
                <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </>
            ) : (
              <>
                <span>View More Designs</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
