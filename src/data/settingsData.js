// Sample options and defaults for the MatesMake Settings page

export const settingsNavSections = [
  { id: 'account', label: 'Account' },
  { id: 'avatar', label: 'Profile & Avatar' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'collaboration', label: 'Collaboration Preferences' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'support', label: 'Help & Support' },
];

export const defaultSettings = {
  account: {
    fullName: 'Rahul Sharma',
    email: 'rahul.sharma@zenithai.edu',
    college: 'Zenith School of AI',
    course: 'B.Tech in Artificial Intelligence',
    semester: '1st Semester',
    createdAt: 'August 18, 2026',
    accountId: 'MM-2026-0142',
  },
  identity: {
    selectedAvatarId: 'avatar-1',
    profilePicture: '', // Base64 or object URL when a local image is chosen
  },
  appearance: {
    theme: 'light', // 'light' | 'dark' | 'system'
    accent: 'yellow', // 'yellow' | 'blue' | 'black'
    font: 'manrope', // 'manrope' | 'jakarta'
    fontSize: 'medium', // 'small' | 'medium' | 'large'
  },
  notifications: {
    collaborationRequests: true,
    projectInvitations: true,
    teamUpdates: true,
    projectActivity: false,
    teammateRecommendations: true,
    platformAnnouncements: false,
  },
  privacy: {
    profileVisible: true,
    showSkills: true,
    showProjects: true,
    showAvailability: true,
    allowRequests: true,
  },
  collaboration: {
    roles: ['Frontend Developer', 'AI/ML Developer'],
    categories: ['Artificial Intelligence', 'Web Development'],
    availability: ['Weekends', 'Evenings'],
    mode: 'Remote',
  },
  accessibility: {
    reduceAnimations: false,
    largerText: false,
    highContrast: false,
    clearFocus: true,
  },
};

// 10 diverse, friendly student-oriented illustrated avatar presets
export const avatarCollection = [
  {
    id: 'avatar-1',
    label: 'Rahul Classic',
    bg: '#FEF9C3',
    shirt: '#18181B',
    skin: '#E4B192',
    hair: '#18181B',
    hairStyle: 'textured',
    accessory: 'none',
  },
  {
    id: 'avatar-2',
    label: 'Maya Waves',
    bg: '#F3F4F6',
    shirt: '#FACC15',
    skin: '#F3C5A8',
    hair: '#27272A',
    hairStyle: 'wavy',
    accessory: 'glasses',
  },
  {
    id: 'avatar-3',
    label: 'Arjun Specs',
    bg: '#FEF3C7',
    shirt: '#27272A',
    skin: '#D99B78',
    hair: '#18181B',
    hairStyle: 'parted',
    accessory: 'glasses',
  },
  {
    id: 'avatar-4',
    label: 'Neha Bun',
    bg: '#F4F4F5',
    shirt: '#3F3F46',
    skin: '#F0BEA0',
    hair: '#18181B',
    hairStyle: 'bun',
    accessory: 'headband',
  },
  {
    id: 'avatar-5',
    label: 'Kabir Beanie',
    bg: '#FEF9C3',
    shirt: '#18181B',
    skin: '#C68B66',
    hair: '#18181B',
    hairStyle: 'short',
    accessory: 'beanie',
  },
  {
    id: 'avatar-6',
    label: 'Sana Bob',
    bg: '#F3F4F6',
    shirt: '#EAB308',
    skin: '#EAB89B',
    hair: '#27272A',
    hairStyle: 'bob',
    accessory: 'none',
  },
  {
    id: 'avatar-7',
    label: 'Dev Beats',
    bg: '#FEF08A',
    shirt: '#18181B',
    skin: '#E2AF91',
    hair: '#18181B',
    hairStyle: 'curly',
    accessory: 'headphones',
  },
  {
    id: 'avatar-8',
    label: 'Tara Braids',
    bg: '#F4F4F5',
    shirt: '#27272A',
    skin: '#BD815F',
    hair: '#18181B',
    hairStyle: 'puffs',
    accessory: 'glasses',
  },
  {
    id: 'avatar-9',
    label: 'Rohan Cap',
    bg: '#FEF9C3',
    shirt: '#52525B',
    skin: '#F2C6AA',
    hair: '#27272A',
    hairStyle: 'short',
    accessory: 'cap',
  },
  {
    id: 'avatar-10',
    label: 'Ananya Studio',
    bg: '#F3F4F6',
    shirt: '#18181B',
    skin: '#D69B79',
    hair: '#18181B',
    hairStyle: 'wavy',
    accessory: 'headphones',
  },
];

export const notificationOptions = [
  {
    key: 'collaborationRequests',
    label: 'Collaboration requests',
    description: 'Get notified when another student sends you a request to team up.',
  },
  {
    key: 'projectInvitations',
    label: 'Project invitations',
    description: 'Receive alerts when someone invites you to join their project.',
  },
  {
    key: 'teamUpdates',
    label: 'Team updates',
    description: 'Stay informed about new members and shared workspace messages.',
  },
  {
    key: 'projectActivity',
    label: 'Project activity',
    description: 'See updates when bookmarks or sample project details change.',
  },
  {
    key: 'teammateRecommendations',
    label: 'New teammate recommendations',
    description: 'Get suggestions when students with matching skills join MatesMake.',
  },
  {
    key: 'platformAnnouncements',
    label: 'Platform announcements',
    description: 'Hear about new MatesMake releases, features, and campus events.',
  },
];

export const privacyOptions = [
  {
    key: 'profileVisible',
    label: 'Make profile visible to other students',
    description: 'Allow fellow students to find your profile across MatesMake.',
  },
  {
    key: 'showSkills',
    label: 'Show skills on profile',
    description: 'Display your programming languages and tech skills publicly.',
  },
  {
    key: 'showProjects',
    label: 'Show projects on profile',
    description: 'Let other students browse the projects you have created or joined.',
  },
  {
    key: 'showAvailability',
    label: 'Show collaboration availability',
    description: 'Share when you are generally free to team up on new builds.',
  },
  {
    key: 'allowRequests',
    label: 'Allow students to send collaboration requests',
    description: 'Let compatible teammates reach out with project collaboration invites.',
  },
];

export const collaborationOptions = {
  roles: [
    'Frontend Developer',
    'Backend Developer',
    'AI/ML Developer',
    'UI/UX Designer',
    'Data Analyst',
    'Project Manager',
  ],
  categories: [
    'Artificial Intelligence',
    'Web Development',
    'Mobile Applications',
    'Open Source',
    'Social Impact',
    'Other',
  ],
  availability: ['Weekdays', 'Weekends', 'Evenings', 'Flexible'],
  modes: ['Remote', 'In-person', 'Hybrid'],
};

export const helpSupportItems = [
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    description: 'Learn how MatesMake matching, teams, and profiles work.',
  },
  {
    id: 'report',
    title: 'Report a Problem',
    description: 'Flag UI issues or broken flows during this frontend preview.',
  },
  {
    id: 'contact',
    title: 'Contact Support',
    description: 'Reach out to the MatesMake team for student feedback.',
  },
  {
    id: 'about',
    title: 'About MatesMake',
    description: 'Version 0.2 — Built to help students find people and build ideas.',
  },
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'Read how student preferences are handled locally in preview mode.',
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    description: 'Community guidelines for friendly student collaboration.',
  },
];
