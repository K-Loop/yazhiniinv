import { motion, useReducedMotion } from 'motion/react';
import { Expand } from 'lucide-react';
import { IllustratedCardArt } from './DecorativeOrnaments';

export default function InvitationCard({ item, index = 0, onPreview }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25), ease: 'easeOut' }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      className="group relative rounded-xl overflow-hidden bg-[#FFFBF4] shadow-[0_10px_26px_-14px_rgba(114,14,32,0.2)] hover:shadow-[0_18px_38px_-14px_rgba(114,14,32,0.28)] border border-[#EAD9C4]/70 transition-shadow duration-300"
    >
      <button
        type="button"
        onClick={() => onPreview?.(item)}
        className="block w-full aspect-[4/3] overflow-hidden relative text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#800020]"
        aria-label={`Preview ${item.title}`}
      >
        {item.previewType === 'photo' ? (
          <img
            src={item.image}
            alt={`${item.title} — ${item.subtitle}`}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <IllustratedCardArt
              motif={item.motif}
              title={item.title}
              subtitle={item.subtitle}
            />
          </div>
        )}

        {/* Minimal unobtrusive hover preview icon + subtle bottom title gradient on hover only */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B0611]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFF8EB]/90 text-[#720E20] shadow-sm opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
          aria-hidden="true"
        >
          <Expand className="w-3.5 h-3.5" />
        </span>
        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="text-xs font-medium text-[#FFF8EB] drop-shadow truncate">
            {item.title}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
