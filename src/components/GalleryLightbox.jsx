import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { IllustratedCardArt } from './DecorativeOrnaments';

export default function GalleryLightbox({
  items = [],
  currentIndex,
  onClose,
  onChangeIndex,
  onEnquireDesign,
}) {
  const prefersReduced = useReducedMotion();
  const isOpen = currentIndex !== null && currentIndex >= 0 && items[currentIndex];
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  const categoryName =
    CATEGORIES.find((c) => c.id === currentItem?.category)?.name || 'Invitation';

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#24060D]/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-[#FFF8EB]/90 hover:bg-white text-[#720E20] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Frame */}
          <motion.div
            key={currentItem.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-[#FFF9F1] border border-[#E5CEB2] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            {/* Image / Artwork Preview Pane */}
            <div className="md:col-span-7 relative bg-[#FDF3E9] flex items-center justify-center min-h-[260px] sm:min-h-[360px]">
              {currentItem.previewType === 'photo' ? (
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="w-full h-full max-h-[65vh] object-cover"
                />
              ) : (
                <div className="w-full h-[320px] sm:h-[400px]">
                  <IllustratedCardArt
                    motif={currentItem.motif}
                    title={currentItem.title}
                    subtitle={currentItem.subtitle}
                  />
                </div>
              )}

              {/* Prev / Next Navigation Arrows */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((currentIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous design"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFF8EB]/90 hover:bg-white text-[#720E20] shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((currentIndex + 1) % items.length)}
                    aria-label="Next design"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFF8EB]/90 hover:bg-white text-[#720E20] shadow-md flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Metadata & Order Details Pane */}
            <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-[#FFFBF4]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[#FCE8DF] border border-[#EAD0BF] px-3 py-1 text-[11px] font-medium text-[#800020]">
                    {categoryName}
                  </span>
                  <span className="text-xs text-[#6E473B]">
                    {currentIndex + 1} / {items.length}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-[#720E20] leading-snug">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#89945B]">
                  {currentItem.subtitle}
                </p>

                <p className="mt-4 text-sm text-[#4D2525] leading-relaxed">
                  {currentItem.description}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-[#EAD9C4] pt-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6E473B] font-medium">Paper Stock</dt>
                    <dd className="text-[#4D2525] text-right">{currentItem.paper}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6E473B] font-medium">Craft Finish</dt>
                    <dd className="text-[#4D2525] text-right">{currentItem.finish}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6E473B] font-medium">Colour Palette</dt>
                    <dd className="text-[#4D2525] text-right">
                      {currentItem.palette.join(' • ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAD9C4] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquireDesign?.(currentItem);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] px-5 py-3 text-sm font-medium shadow-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire About This Design</span>
                </button>
                <p className="text-[11px] text-center text-[#6E473B]">
                  Tamil &amp; English wording fully customisable
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
