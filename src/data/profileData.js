// Sample Student Profile data for MatesMake (/app/profile).
// Kept separate from UI components so it is easy to read and update.

export const initialProfile = {
  name: 'Rahul Sharma',
  headline: 'AI Student | Python Developer | Curious Builder',
  course: 'B.Tech in Artificial Intelligence',
  semester: '1st Semester',
  college: 'Zenith School of AI',
  location: 'India',
  bio: 'Curious about how technology works beneath the surface. Currently exploring AI, development and creative ways to solve real-world problems. Always excited to learn, experiment and build something meaningful.',
  lookingForTeammates: true,
  preferredRoles: ['Frontend Developer', 'AI/ML Developer'],
  preferredProjectTypes: ['AI Projects', 'Web Applications'],
  availability: 'Weekends and evenings',
  preferredCollaboration: 'Remote / Online',
};

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    accentBg: 'bg-[#DBEAFE]',
    badgeColor: 'bg-[#2563EB] text-white',
    items: [
      { name: 'Python', chipBg: 'bg-[#FEF9C3]' },
      { name: 'JavaScript', chipBg: 'bg-[#DBEAFE]' },
      { name: 'HTML', chipBg: 'bg-[#FEE2E2]' },
      { name: 'CSS', chipBg: 'bg-[#EDE9FE]' },
    ],
  },
  {
    id: 'technologies',
    title: 'Technologies',
    accentBg: 'bg-[#FEE2E2]',
    badgeColor: 'bg-[#E62E2D] text-white',
    items: [
      { name: 'Artificial Intelligence', chipBg: 'bg-[#D1FAE5]' },
      { name: 'Git & GitHub', chipBg: 'bg-[#F3F4F6]' },
    ],
  },
  {
    id: 'other',
    title: 'Other Skills',
    accentBg: 'bg-[#FEF9C3]',
    badgeColor: 'bg-[#0F1115] text-white',
    items: [{ name: 'Problem Solving', chipBg: 'bg-[#FFE4E6]' }],
  },
];

export const studentInterests = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    cardBg: 'bg-[#DBEAFE]',
    iconBg: 'bg-[#2563EB] text-white',
    tilt: '-rotate-1',
    icon: 'spark',
  },
  {
    id: 'web',
    label: 'Web Development',
    cardBg: 'bg-[#FEE2E2]',
    iconBg: 'bg-[#E62E2D] text-white',
    tilt: 'rotate-1',
    icon: 'code',
  },
  {
    id: 'oss',
    label: 'Open Source',
    cardBg: 'bg-[#D1FAE5]',
    iconBg: 'bg-[#059669] text-white',
    tilt: '-rotate-1',
    icon: 'flower',
  },
  {
    id: 'sys',
    label: 'System Design',
    cardBg: 'bg-[#EDE9FE]',
    iconBg: 'bg-[#7C3AED] text-white',
    tilt: 'rotate-1',
    icon: 'blocks',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    cardBg: 'bg-[#FEF9C3]',
    iconBg: 'bg-[#0F1115] text-[#FACC15]',
    tilt: '-rotate-1',
    icon: 'bolt',
  },
  {
    id: 'side-projects',
    label: 'Building Side Projects',
    cardBg: 'bg-[#FFEDD5]',
    iconBg: 'bg-[#E62E2D] text-white',
    tilt: 'rotate-1',
    icon: 'rocket',
  },
];

export const studentProjects = [
  {
    id: 'matesmake',
    title: 'MatesMake',
    category: 'Full Stack / Student Collaboration',
    description:
      'A platform that helps students find teammates and build projects together.',
    skills: ['React', 'JavaScript', 'UI Design'],
    status: 'In Progress',
    bannerBg: 'bg-[#DBEAFE]',
    accentHex: '#2563EB',
    statusStyle: 'bg-[#2563EB] text-white',
    illustration: 'network',
  },
  {
    id: 'smartcalc',
    title: 'SmartCalc',
    category: 'Web Development',
    description:
      'A simple calculator built while learning JavaScript and DOM manipulation.',
    skills: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed',
    bannerBg: 'bg-[#D1FAE5]',
    accentHex: '#059669',
    statusStyle: 'bg-[#059669] text-white',
    illustration: 'calc',
  },
  {
    id: 'restaurantos',
    title: 'RestaurantOS',
    category: 'Python',
    description: 'A terminal-based restaurant management project.',
    skills: ['Python', 'Functions', 'Git'],
    status: 'In Progress',
    bannerBg: 'bg-[#FEF9C3]',
    accentHex: '#E62E2D',
    statusStyle: 'bg-[#E62E2D] text-white',
    illustration: 'terminal',
  },
];

export const studentAchievements = [
  {
    id: 'first-project',
    title: 'First Project Created',
    subtitle: 'Turned an idea into running code',
    badgeBg: 'bg-[#FEF9C3]',
    iconColor: '#E62E2D',
    stickerTag: 'Builder',
    tilt: '-rotate-1',
  },
  {
    id: 'open-source',
    title: 'Open Source Explorer',
    subtitle: 'Learning Git, repos & sharing work',
    badgeBg: 'bg-[#DBEAFE]',
    iconColor: '#2563EB',
    stickerTag: 'Explorer',
    tilt: 'rotate-1',
  },
  {
    id: 'hackathon',
    title: 'Hackathon Enthusiast',
    subtitle: 'Ready for weekend build sprints',
    badgeBg: 'bg-[#FEE2E2]',
    iconColor: '#0F1115',
    stickerTag: 'Sprinter',
    tilt: '-rotate-1',
  },
];
