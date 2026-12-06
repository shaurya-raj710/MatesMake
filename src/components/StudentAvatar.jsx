// Flat-vector student portraits strictly aligned to Blue, Bright Red, Black, and White

const avatarThemes = {
  aditi: {
    bg: '#EFF6FF',
    shirt: '#2563EB',
    skin: '#F3C5A8',
    hair: '#0F1115',
    cheek: '#F2A0A0',
    style: 'wavy',
    hasGlasses: false,
  },
  arjun: {
    bg: '#FEF2F2',
    shirt: '#E62E2D',
    skin: '#E6B597',
    hair: '#0F1115',
    cheek: '#EA9999',
    style: 'parted',
    hasGlasses: true,
  },
  neha: {
    bg: '#F1F3F6',
    shirt: '#0F1115',
    skin: '#F1C2A6',
    hair: '#1E2229',
    cheek: '#EF9A9A',
    style: 'bun',
    hasGlasses: false,
  },
  rahul: {
    bg: '#EFF6FF',
    shirt: '#2563EB',
    skin: '#E4B192',
    hair: '#0F1115',
    cheek: '#EA9999',
    style: 'textured',
    hasGlasses: false,
  },
}

export default function StudentAvatar({ variant = 'rahul', size = 'md' }) {
  const theme = avatarThemes[variant] || avatarThemes.rahul
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'xl'
        ? 'h-28 w-28 rounded-2xl sm:h-32 sm:w-32'
        : size === 'lg'
          ? 'h-16 w-16 rounded-2xl'
          : 'h-14 w-14 rounded-2xl'

  return (
    <div
      aria-hidden="true"
      className={`shrink-0 overflow-hidden border border-[#E4E7EC] ${sizeClass}`}
      style={{ backgroundColor: theme.bg }}
    >
      <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
        {/* Soft white backdrop */}
        <circle cx="40" cy="43" r="27" fill="#FFFFFF" fillOpacity="0.65" />

        {/* Back hair / bun */}
        {theme.style === 'wavy' && (
          <path
            d="M21 40C21 25 29 17 40 17C51 17 59 25 59 40L61 59C55 62 25 62 19 59L21 40Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'bun' && (
          <>
            <circle cx="40" cy="17" r="8.5" fill={theme.hair} />
            <path
              d="M23 36C23 24 30 18 40 18C50 18 57 24 57 36L58 49C52 52 28 52 22 49L23 36Z"
              fill={theme.hair}
            />
          </>
        )}

        {/* Sweater & collar */}
        <path
          d="M15 80C17 64 27 57.5 40 57.5C53 57.5 63 64 65 80H15Z"
          fill={theme.shirt}
        />
        <path
          d="M32 58.5C34.5 63.5 45.5 63.5 48 58.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Neck & ears */}
        <rect x="35" y="48" width="10" height="12" rx="5" fill={theme.skin} />
        <circle cx="26" cy="39" r="3.4" fill={theme.skin} />
        <circle cx="54" cy="39" r="3.4" fill={theme.skin} />

        {/* Face */}
        <rect x="26.5" y="24" width="27" height="29" rx="13.5" fill={theme.skin} />

        {/* Front hair */}
        {theme.style === 'textured' && (
          <path
            d="M25.5 34C25.5 23.5 31.5 17 40 17C48.5 17 54.5 23.5 54.5 34C52 29 47.5 27 42.5 28C38 29 35 26 30.5 28.5C28 29.8 26.8 31.5 25.5 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'parted' && (
          <path
            d="M26 34C26 23.5 32 17.5 40.5 17.5C49 17.5 54 23.5 54 33C50.5 27.5 44.5 26 38.5 27.5C33 28.8 29 31 26 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'wavy' && (
          <path
            d="M26.5 34C27.5 24 33 19.5 40 19.5C47 19.5 52.5 24 53.5 34C49.5 29.5 45.5 27 40 27C34.5 27 30.5 29.5 26.5 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'bun' && (
          <path
            d="M26.5 33.5C27.5 24 33 19.5 40 19.5C47 19.5 52.5 24 53.5 33.5C49 28.5 44 27 39.5 27.5C34.5 28 30 30 26.5 33.5Z"
            fill={theme.hair}
          />
        )}

        {/* Brows & eyes */}
        <path d="M32 34.5C33.5 33.7 35.2 33.7 36.5 34.5" stroke={theme.hair} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M43.5 34.5C44.8 33.7 46.5 33.7 48 34.5" stroke={theme.hair} strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="34.5" cy="38.5" r="1.7" fill="#0F1115" />
        <circle cx="45.5" cy="38.5" r="1.7" fill="#0F1115" />

        {/* Subtle glasses for Arjun */}
        {theme.hasGlasses && (
          <g stroke="#0F1115" strokeWidth="1.3">
            <rect x="30.2" y="35.3" width="8.5" height="6.5" rx="2.2" />
            <rect x="41.3" y="35.3" width="8.5" height="6.5" rx="2.2" />
            <path d="M38.7 38.2H41.3" />
          </g>
        )}

        {/* Blush & warm smile */}
        <ellipse cx="31.5" cy="42.5" rx="2.4" ry="1.4" fill={theme.cheek} fillOpacity="0.55" />
        <ellipse cx="48.5" cy="42.5" rx="2.4" ry="1.4" fill={theme.cheek} fillOpacity="0.55" />
        <path
          d="M36.5 44.8C38 46.6 42 46.6 43.5 44.8"
          stroke="#0F1115"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
