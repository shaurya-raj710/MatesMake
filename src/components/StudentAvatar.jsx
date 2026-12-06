// Hand-crafted flat pastel vector portraits inspired by modern editorial student illustrations

const avatarThemes = {
  aditi: {
    bg: '#E8E4FC',
    shirt: '#6C63FF',
    skin: '#F7C9B0',
    hair: '#2E2740',
    cheek: '#F29B9B',
    style: 'wavy',
  },
  arjun: {
    bg: '#FCE8D5',
    shirt: '#FF7A45',
    skin: '#ECC1A1',
    hair: '#242329',
    cheek: '#EA947A',
    style: 'short',
  },
  neha: {
    bg: '#DCF2F8',
    shirt: '#22B89A',
    skin: '#F5C4AC',
    hair: '#3A325C',
    cheek: '#F0949E',
    style: 'bob',
  },
  rahul: {
    bg: '#FFE8DA',
    shirt: '#1F3EFF',
    skin: '#E6B697',
    hair: '#1E202B',
    cheek: '#E58D78',
    style: 'curly',
  },
}

export default function StudentAvatar({ variant = 'rahul', size = 'md' }) {
  const theme = avatarThemes[variant] || avatarThemes.rahul
  const sizeClass =
    size === 'sm'
      ? 'h-10 w-10 rounded-xl'
      : size === 'lg'
        ? 'h-16 w-16 rounded-2xl'
        : 'h-14 w-14 rounded-2xl'

  return (
    <div
      aria-hidden="true"
      className={`shrink-0 overflow-hidden border border-black/5 ${sizeClass}`}
      style={{ backgroundColor: theme.bg }}
    >
      <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
        {/* Soft decorative circle backdrop */}
        <circle cx="40" cy="42" r="28" fill="#FFFFFF" fillOpacity="0.4" />

        {/* Back hair for longer styles */}
        {theme.style === 'wavy' && (
          <path
            d="M21 39C21 25 29 17 40 17C51 17 59 25 59 39L61 58C55 61 25 61 19 58L21 39Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'bob' && (
          <path
            d="M22 37C22 24 30 17 40 17C50 17 58 24 58 37L59 50C53 53 27 53 21 50L22 37Z"
            fill={theme.hair}
          />
        )}

        {/* Shoulders / sweater */}
        <path
          d="M16 80C17.5 64.5 27.5 58 40 58C52.5 58 62.5 64.5 64 80H16Z"
          fill={theme.shirt}
        />
        {/* Collar detail */}
        <path
          d="M33 59C35 63.5 45 63.5 47 59"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Neck */}
        <rect x="35" y="48" width="10" height="12" rx="5" fill={theme.skin} />

        {/* Ears */}
        <circle cx="26" cy="39" r="3.5" fill={theme.skin} />
        <circle cx="54" cy="39" r="3.5" fill={theme.skin} />

        {/* Face */}
        <rect x="26.5" y="24" width="27" height="29" rx="13.5" fill={theme.skin} />

        {/* Hair front */}
        {theme.style === 'short' && (
          <path
            d="M26 34C26 24 32 18 40.5 18C49 18 54 24 54 33C51 28 45 26.5 39 27.5C33 28.5 29 30.5 26 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'curly' && (
          <path
            d="M25.5 34C25 24 31 17 40 17C49 17 55 24 54.5 34C52 29.5 48 27.5 43.5 28C39.5 28.5 35.5 26.5 31.5 28.5C28.5 30 27 31.5 25.5 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'wavy' && (
          <path
            d="M26.5 34C27.5 24.5 33 20 40 20C47 20 52.5 24.5 53.5 34C49.5 30 45.5 27.5 40 27.5C34.5 27.5 30.5 30 26.5 34Z"
            fill={theme.hair}
          />
        )}
        {theme.style === 'bob' && (
          <path
            d="M26.5 33C27 24.5 33 20 40 20C47 20 53 24.5 53.5 33C49.5 28.5 44 27 38 28C33 28.8 29 30.5 26.5 33Z"
            fill={theme.hair}
          />
        )}

        {/* Friendly eyes & blush */}
        <circle cx="34.5" cy="38.5" r="1.8" fill="#1F1E24" />
        <circle cx="45.5" cy="38.5" r="1.8" fill="#1F1E24" />
        <ellipse cx="31.5" cy="42.5" rx="2.6" ry="1.5" fill={theme.cheek} fillOpacity="0.65" />
        <ellipse cx="48.5" cy="42.5" rx="2.6" ry="1.5" fill={theme.cheek} fillOpacity="0.65" />

        {/* Warm smile */}
        <path
          d="M36.5 44.5C38 46.5 42 46.5 43.5 44.5"
          stroke="#1F1E24"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
