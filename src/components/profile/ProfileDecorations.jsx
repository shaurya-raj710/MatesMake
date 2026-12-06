// Tasteful, hand-crafted SVG flowers, botanical leaves, stars, and doodles for the Student Profile

export function DaisyFlower({
  petalColor = '#FACC15',
  centerColor = '#E62E2D',
  className = 'h-10 w-10',
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* 6 rounded petals with crisp ink outlines */}
      <ellipse cx="32" cy="14" rx="8" ry="11" fill={petalColor} stroke="#0F1115" strokeWidth="2.4" />
      <ellipse cx="32" cy="50" rx="8" ry="11" fill={petalColor} stroke="#0F1115" strokeWidth="2.4" />
      <ellipse
        cx="16.4"
        cy="23"
        rx="8"
        ry="11"
        transform="rotate(-60 16.4 23)"
        fill={petalColor}
        stroke="#0F1115"
        strokeWidth="2.4"
      />
      <ellipse
        cx="47.6"
        cy="41"
        rx="8"
        ry="11"
        transform="rotate(-60 47.6 41)"
        fill={petalColor}
        stroke="#0F1115"
        strokeWidth="2.4"
      />
      <ellipse
        cx="47.6"
        cy="23"
        rx="8"
        ry="11"
        transform="rotate(60 47.6 23)"
        fill={petalColor}
        stroke="#0F1115"
        strokeWidth="2.4"
      />
      <ellipse
        cx="16.4"
        cy="41"
        rx="8"
        ry="11"
        transform="rotate(60 16.4 41)"
        fill={petalColor}
        stroke="#0F1115"
        strokeWidth="2.4"
      />
      {/* Flower center */}
      <circle cx="32" cy="32" r="9.5" fill={centerColor} stroke="#0F1115" strokeWidth="2.4" />
      <circle cx="29" cy="29.5" r="2" fill="#FFFFFF" fillOpacity="0.7" />
    </svg>
  )
}

export function LeafSprig({ leafColor = '#34D399', className = 'h-12 w-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 52C20 38 30 26 48 14"
        stroke="#0F1115"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M25 36C15 34 11 24 16 17C24 18 29 26 25 36Z"
        fill={leafColor}
        stroke="#0F1115"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M34 26C35 15 44 10 52 13C51 22 43 28 34 26Z"
        fill={leafColor}
        stroke="#0F1115"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M28 42C37 44 45 40 48 32C40 29 31 33 28 42Z"
        fill="#6EE7B7"
        stroke="#0F1115"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkleDoodle({ fill = '#FACC15', className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L23.8 15.2L36 20L23.8 24.8L20 37L16.2 24.8L4 20L16.2 15.2L20 3Z"
        fill={fill}
        stroke="#0F1115"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SquiggleLine({ stroke = '#2563EB', className = 'h-4 w-28' }) {
  return (
    <svg
      viewBox="0 0 120 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 10C13 2 23 14 33 6C43 -1 53 13 63 6C73 -1 83 13 93 6C103 -1 112 10 117 7"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
