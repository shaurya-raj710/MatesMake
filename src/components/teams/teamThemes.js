// Secondary studio accent themes scoped specifically to MatesMake My Teams & Team Details
export const teamAccentThemes = {
  lavender: {
    name: 'Soft Lavender',
    topBar: '#8B5CF6',
    dot: '#7C3AED',
    bandBg: 'bg-[#F5F3FF]',
    bandBorder: 'border-[#E9E3FF]',
    badge: 'border-[#DDD6FE] bg-[#EDE9FE] text-[#5B21B6]',
    progressFill: '#7C3AED',
    avatarHalo: 'ring-[#EDE9FE]',
    tintBg: '#F5F3FF',
  },
  peach: {
    name: 'Soft Peach',
    topBar: '#F97316',
    dot: '#EA580C',
    bandBg: 'bg-[#FFF7ED]',
    bandBorder: 'border-[#FFE8D1]',
    badge: 'border-[#FED7AA] bg-[#FFEDD5] text-[#9A3412]',
    progressFill: '#EA580C',
    avatarHalo: 'ring-[#FFEDD5]',
    tintBg: '#FFF7ED',
  },
  blue: {
    name: 'Muted Blue',
    topBar: '#3B82F6',
    dot: '#2563EB',
    bandBg: 'bg-[#EFF6FF]',
    bandBorder: 'border-[#DCEAFE]',
    badge: 'border-[#BFDBFE] bg-[#DBEAFE] text-[#1E40AF]',
    progressFill: '#2563EB',
    avatarHalo: 'ring-[#DBEAFE]',
    tintBg: '#EFF6FF',
  },
  mint: {
    name: 'Muted Mint',
    topBar: '#10B981',
    dot: '#059669',
    bandBg: 'bg-[#ECFDF5]',
    bandBorder: 'border-[#D1FAE5]',
    badge: 'border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46]',
    progressFill: '#059669',
    avatarHalo: 'ring-[#D1FAE5]',
    tintBg: '#ECFDF5',
  },
  cream: {
    name: 'Warm Butter',
    topBar: '#EAB308',
    dot: '#CA8A04',
    bandBg: 'bg-[#FEFCE8]',
    bandBorder: 'border-[#FEF08A]',
    badge: 'border-[#FDE68A] bg-[#FEF3C7] text-[#854D0E]',
    progressFill: '#EAB308',
    avatarHalo: 'ring-[#FEF3C7]',
    tintBg: '#FEFCE8',
  },
}

const categoryToThemeKey = {
  'Artificial Intelligence': 'lavender',
  'App Development': 'peach',
  'Data Science': 'blue',
  'Web Development': 'mint',
  'Machine Learning': 'cream',
}

// Deterministically resolves a subtle accent identity without modifying stored sample data
export function getTeamAccentTheme(teamOrCategory) {
  if (!teamOrCategory) return teamAccentThemes.lavender

  const category =
    typeof teamOrCategory === 'string'
      ? teamOrCategory
      : teamOrCategory.category

  if (category && categoryToThemeKey[category]) {
    return teamAccentThemes[categoryToThemeKey[category]]
  }

  const keyList = Object.keys(teamAccentThemes)
  const seedText =
    typeof teamOrCategory === 'string'
      ? teamOrCategory
      : teamOrCategory.id || teamOrCategory.name || 'team'
  const hash = Array.from(seedText).reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0
  )
  return teamAccentThemes[keyList[hash % keyList.length]]
}
