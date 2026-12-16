import { motion, useReducedMotion } from 'motion/react';

export function LotusCrest({ className = 'w-11 h-7', variant = 'gold-sage' }) {
  const strokeColor = variant === 'gold' ? '#D6B15F' : '#89945B';
  const accentColor = variant === 'gold' ? '#E4C782' : '#C5A04B';

  return (
    <svg
      viewBox="0 0 64 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M32 4C27.5 11.5 26.5 20 32 27C37.5 20 36.5 11.5 32 4Z"
        stroke={accentColor}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Inner left & right petals */}
      <path
        d="M32 27C23.5 24.5 19.5 17 21 9C26 11.5 29.5 18 32 27Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 27C40.5 24.5 44.5 17 43 9C38 11.5 34.5 18 32 27Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Outer left & right petals */}
      <path
        d="M32 27.5C21 27.5 12 22.5 10 15.5C17 15 24.5 19.5 32 27.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 27.5C43 27.5 52 22.5 54 15.5C47 15 39.5 19.5 32 27.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Base stamen / calyx */}
      <path
        d="M24 31C27.5 30 36.5 30 40 31"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="33.5" r="1.8" stroke={accentColor} strokeWidth="1.4" />
    </svg>
  );
}

export function BannerLotusArt({ className = 'w-20 h-14' }) {
  return (
    <svg
      viewBox="0 0 110 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M55 8C47 21 46 37 55 49C64 37 63 21 55 8Z"
        stroke="#DFC178"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M55 49C42 44 35 31 37 16C46 21 51 33 55 49Z"
        stroke="#DFC178"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M55 49C68 44 75 31 73 16C64 21 59 33 55 49Z"
        stroke="#DFC178"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M55 50C38 49 23 39 20 26C31 26 44 35 55 50Z"
        stroke="#D4AE5E"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M55 50C72 49 87 39 90 26C79 26 66 35 55 50Z"
        stroke="#D4AE5E"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M55 51C34 54 15 49 8 38C21 36 39 42 55 51Z"
        stroke="#C5A04B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M55 51C76 54 95 49 102 38C89 36 71 42 55 51Z"
        stroke="#C5A04B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Delicate inner stamens */}
      <path d="M55 17V36M49 24L53 38M61 24L57 38" stroke="#E8CE8B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M36 57C44 54.5 66 54.5 74 57" stroke="#DFC178" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="55" cy="62" r="2.2" stroke="#DFC178" strokeWidth="1.3" />
    </svg>
  );
}

export function FloralCornerWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#C5A04B" strokeWidth="1.1" opacity="0.22">
        <path d="M22 185C32 135 66 105 112 96" strokeLinecap="round" />
        <path d="M40 165C26 142 32 115 55 104C58 128 52 150 40 165Z" />
        <path d="M62 135C74 114 96 104 120 112C102 128 82 136 62 135Z" />
        <path d="M108 98C98 72 106 42 128 28C136 54 128 82 108 98Z" />
        <path d="M110 98C132 76 164 74 184 90C160 104 134 108 110 98Z" />
        <path d="M110 98C122 116 146 128 172 124C154 106 132 98 110 98Z" />
        <circle cx="110" cy="96" r="14" strokeDasharray="3 3" />
        <circle cx="52" cy="82" r="8" />
        <path d="M28 122C12 102 16 74 36 60C44 82 42 104 28 122Z" />
      </g>
    </svg>
  );
}

export function FloatingPetal({ className = '', color = '#B82A43', delay = 0, duration = 6 }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 28 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -8, 2, 0],
              x: [0, 4, -3, 0],
              rotate: [0, 7, -5, 0],
            }
      }
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <path
        d="M3 14C6 5 16 1 25 4C23 14 13 20 3 14Z"
        fill={color}
        fillOpacity="0.82"
      />
    </motion.svg>
  );
}

export function IllustratedCardArt({ motif, title, subtitle }) {
  const isDark = motif === 'diya';
  const isPeach = motif === 'baby-cradle' || motif === 'hearth-floral';

  const bgClass = isDark
    ? 'bg-gradient-to-br from-[#6F061B] via-[#800020] to-[#560313] text-[#FFF8EB]'
    : isPeach
      ? 'bg-gradient-to-br from-[#FFF4EA] via-[#FCE8DF] to-[#F7DBC9] text-[#720E20]'
      : 'bg-gradient-to-br from-[#FFFBF3] via-[#FDF3E5] to-[#F6E6D2] text-[#720E20]';

  const accentStroke = isDark ? '#DFC178' : '#C5A04B';
  const secondaryStroke = isDark ? '#F5DEC0' : '#800020';

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center p-5 text-center select-none overflow-hidden ${bgClass}`}
    >
      {/* Subtle outer ornate border */}
      <div
        className="absolute inset-3 rounded-lg border pointer-events-none"
        style={{ borderColor: isDark ? 'rgba(223, 193, 120, 0.45)' : 'rgba(197, 160, 75, 0.55)' }}
      />
      <div
        className="absolute inset-4 rounded-md border border-dashed pointer-events-none"
        style={{ borderColor: isDark ? 'rgba(223, 193, 120, 0.25)' : 'rgba(128, 0, 32, 0.16)' }}
      />

      {/* Motif SVG */}
      <div className="mb-2.5">
        {motif === 'baby-cradle' || motif === 'seemantham' || motif === 'baby-botanical' ? (
          <svg viewBox="0 0 80 56" className="w-16 h-11" fill="none">
            <path d="M16 32C16 42 26 48 40 48C54 48 64 42 64 32" stroke={secondaryStroke} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M22 32H58L54 42H26L22 32Z" stroke={accentStroke} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M26 22C32 14 48 14 54 22" stroke={accentStroke} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="40" cy="11" r="2.2" fill={accentStroke} />
            <circle cx="28" cy="14" r="1.5" fill={secondaryStroke} opacity="0.6" />
            <circle cx="52" cy="14" r="1.5" fill={secondaryStroke} opacity="0.6" />
          </svg>
        ) : motif === 'kalash' || motif === 'doorway' || motif === 'hearth-floral' ? (
          <svg viewBox="0 0 80 58" className="w-16 h-12" fill="none">
            {/* Traditional Kalash & Mango Leaves */}
            <path d="M28 24C22 18 22 11 28 8C31 13 31 19 28 24Z" stroke="#89945B" strokeWidth="1.5" />
            <path d="M52 24C58 18 58 11 52 8C49 13 49 19 52 24Z" stroke="#89945B" strokeWidth="1.5" />
            <path d="M40 22C36 14 38 7 40 4C42 7 44 14 40 22Z" stroke={accentStroke} strokeWidth="1.6" />
            <path d="M31 24H49L46 30H34L31 24Z" stroke={secondaryStroke} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M34 30C27 33 25 43 31 50H49C55 43 53 33 46 30" stroke={secondaryStroke} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M29 41C35 43 45 43 51 41" stroke={accentStroke} strokeWidth="1.3" />
          </svg>
        ) : (
          <svg viewBox="0 0 80 58" className="w-16 h-12" fill="none">
            {/* Lit Brass Diya / Festival Motif */}
            <path d="M40 8C36 14 35 19 40 24C45 19 44 14 40 8Z" stroke={accentStroke} strokeWidth="1.7" fill={accentStroke} fillOpacity="0.25" />
            <path d="M18 32C24 44 56 44 62 32C52 35 28 35 18 32Z" stroke={secondaryStroke} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M32 42L29 49H51L48 42" stroke={accentStroke} strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="24" cy="20" r="1.4" fill={accentStroke} />
            <circle cx="56" cy="20" r="1.4" fill={accentStroke} />
            <circle cx="40" cy="4" r="1.4" fill={accentStroke} />
          </svg>
        )}
      </div>

      <p
        className="font-serif text-base sm:text-lg font-semibold leading-snug px-2"
        style={{ color: isDark ? '#FFF8EB' : '#720E20' }}
      >
        {title}
      </p>
      <p
        className="mt-1 text-[11px] tracking-wide uppercase font-medium"
        style={{ color: isDark ? '#DFC178' : '#89945B' }}
      >
        {subtitle}
      </p>
      <span
        className="mt-3 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium border"
        style={{
          borderColor: isDark ? 'rgba(223,193,120,0.4)' : 'rgba(128,0,32,0.2)',
          color: isDark ? '#F5DEC0' : '#6E473B',
          backgroundColor: isDark ? 'rgba(255,248,235,0.08)' : 'rgba(255,255,255,0.55)',
        }}
      >
        Customisable Design Preview
      </span>
    </div>
  );
}
