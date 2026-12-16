// Multi-depth background + gentle foreground wind-drifting rose & jasmine petals.
// Uses negative animation-delay offsets so petals are already gliding across the screen on load.

const BACK_PETALS = [
  { id: 'b1', startX: 4, size: 22, duration: '15s', delay: '-2s', color: '#B82A43', opacity: 0.62, variant: 0, sway: 'a', mobile: true },
  { id: 'b2', startX: 16, size: 18, duration: '18s', delay: '-9s', color: '#DE7385', opacity: 0.65, variant: 1, sway: 'b', mobile: false },
  { id: 'b3', startX: 28, size: 24, duration: '16s', delay: '-5s', color: '#A31B34', opacity: 0.55, variant: 2, sway: 'a', mobile: true },
  { id: 'b4', startX: 40, size: 19, duration: '14s', delay: '-11s', color: '#E89BA5', opacity: 0.72, variant: 1, sway: 'b', mobile: false },
  { id: 'b5', startX: 52, size: 23, duration: '17s', delay: '-3s', color: '#C83B54', opacity: 0.6, variant: 0, sway: 'a', mobile: true },
  { id: 'b6', startX: 64, size: 20, duration: '15s', delay: '-12s', color: '#DFC178', opacity: 0.65, variant: 2, sway: 'b', mobile: false },
  { id: 'b7', startX: 75, size: 22, duration: '19s', delay: '-7s', color: '#B82A43', opacity: 0.58, variant: 0, sway: 'a', mobile: true },
  { id: 'b8', startX: 86, size: 18, duration: '16s', delay: '-14s', color: '#E58E9A', opacity: 0.68, variant: 1, sway: 'b', mobile: false },
  { id: 'b9', startX: -5, size: 21, duration: '17s', delay: '-6s', color: '#D35D72', opacity: 0.62, variant: 2, sway: 'a', mobile: false },
  { id: 'b10', startX: 34, size: 17, duration: '13.5s', delay: '-8s', color: '#E2BD75', opacity: 0.64, variant: 1, sway: 'b', mobile: false },
];

const FRONT_PETALS = [
  { id: 'f1', startX: 8, size: 24, duration: '14s', delay: '-4s', color: '#B82A43', opacity: 0.76, variant: 0, sway: 'b', mobile: true },
  { id: 'f2', startX: 24, size: 19, duration: '16.5s', delay: '-11s', color: '#EB9AA4', opacity: 0.8, variant: 1, sway: 'a', mobile: false },
  { id: 'f3', startX: 44, size: 22, duration: '15s', delay: '-1.5s', color: '#C93D56', opacity: 0.72, variant: 2, sway: 'b', mobile: true },
  { id: 'f4', startX: 60, size: 20, duration: '17.5s', delay: '-9.5s', color: '#DFC178', opacity: 0.75, variant: 1, sway: 'a', mobile: false },
  { id: 'f5', startX: 78, size: 25, duration: '14.5s', delay: '-6.5s', color: '#9E1B32', opacity: 0.72, variant: 0, sway: 'b', mobile: true },
  { id: 'f6', startX: 12, size: 21, duration: '18s', delay: '-13s', color: '#E0798A', opacity: 0.78, variant: 2, sway: 'a', mobile: false },
  { id: 'f7', startX: 50, size: 18, duration: '13s', delay: '-7.5s', color: '#F0ACB3', opacity: 0.82, variant: 0, sway: 'b', mobile: false },
  { id: 'f8', startX: 88, size: 21, duration: '16s', delay: '-3.5s', color: '#D35D72', opacity: 0.74, variant: 1, sway: 'a', mobile: true },
];

function PetalSvg({ variant, color, size }) {
  const height = Math.round(size * 0.86);

  if (variant === 1) {
    return (
      <svg width={size} height={height} viewBox="0 0 28 24" fill="none" aria-hidden="true">
        <path d="M3 15C5 6 15 1 25 5C23 15 13 21 3 15Z" fill={color} />
        <path
          d="M6 14C11 11 17 8 22 6"
          stroke="#FFF8EB"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg width={size} height={height} viewBox="0 0 28 24" fill="none" aria-hidden="true">
        <path d="M14 2C21 4 25 11 22 18C18 22 9 21 5 15C3 9 7 3 14 2Z" fill={color} />
        <path
          d="M13 5C14 10 13 15 11 19"
          stroke="#FFF8EB"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={height} viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <path d="M2 13C6 4 17 2 26 7C22 16 12 22 2 13Z" fill={color} />
    </svg>
  );
}

function PetalLayer({ petals, zIndexClass, softShadow = false }) {
  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden ${zIndexClass}`}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.startX}vw`,
            top: 0,
            filter: softShadow ? 'drop-shadow(0 4px 6px rgba(114, 14, 32, 0.16))' : undefined,
            '--petal-duration': p.duration,
            '--petal-delay': p.delay,
            '--petal-opacity': p.opacity,
          }}
          className={`${p.sway === 'a' ? 'breeze-petal-a' : 'breeze-petal-b'} ${
            p.mobile ? 'block' : 'hidden md:block'
          }`}
        >
          <PetalSvg variant={p.variant} color={p.color} size={p.size} />
        </div>
      ))}
    </div>
  );
}

export default function AmbientPetals() {
  return (
    <>
      <PetalLayer petals={BACK_PETALS} zIndexClass="z-[2]" />
      <PetalLayer petals={FRONT_PETALS} zIndexClass="z-[25]" softShadow />
    </>
  );
}
