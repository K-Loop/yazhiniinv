export function CategoryIcon({ id, className = 'w-8 h-8' }) {
  switch (id) {
    case 'wedding':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle cx="17.5" cy="25" r="9.5" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="26.5" cy="25" r="9.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M22 10.5L24.8 13.5L22 16.5L19.2 13.5L22 10.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M18.5 8.5L19.5 10.5M25.5 8.5L24.5 10.5M22 6.5V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'temple':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path d="M11 36H33" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M13.5 36L16 14H28L30.5 36" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17.5 14L19 9.5H25L26.5 14" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M20.5 9.5V7M23.5 9.5V7M22 9.5V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14.5 28H29.5M15.2 21.5H28.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M19.5 36V30.5C19.5 29.1 20.6 28 22 28C23.4 28 24.5 29.1 24.5 30.5V36" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'baby-shower':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 10C22 12.2 20.5 13.5 19 14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="22" cy="23.5" r="10.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M11.5 22.5C9.5 22.5 9.5 26 11.5 26M32.5 22.5C34.5 22.5 34.5 26 32.5 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="18.2" cy="22.5" r="1.2" fill="currentColor" />
          <circle cx="25.8" cy="22.5" r="1.2" fill="currentColor" />
          <path d="M19.2 27C20.6 28.4 23.4 28.4 24.8 27" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M22 10C24 10 25.5 11.5 24.5 13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'housewarming':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 22L22 11L34.5 22"
            stroke="currentColor"
            strokeWidth="1.95"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 20V34.5H31V20"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 34.5V26.5C19 25.1 20.1 24 21.5 24H22.5C23.9 24 25 25.1 25 26.5V34.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );

    case 'festival':
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 9.5C19.5 13.2 19 16.5 22 19.8C25 16.5 24.5 13.2 22 9.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 24.5C13.5 32.5 30.5 32.5 33.5 24.5C27.5 26.5 16.5 26.5 10.5 24.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M17.5 31L15.5 35H28.5L26.5 31" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );

    case 'custom':
    default:
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M26 11.5H13.5C11.8 11.5 10.5 12.8 10.5 14.5V31.5C10.5 33.2 11.8 34.5 13.5 34.5H30.5C32.2 34.5 33.5 33.2 33.5 31.5V19"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M21 24L33.2 11.8C34.2 10.8 35.8 10.8 36.8 11.8C37.8 12.8 37.8 14.4 36.8 15.4L24.6 27.6L19.5 29L21 24Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
