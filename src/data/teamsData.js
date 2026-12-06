// Sample teams and pending invitations data for MatesMake My Teams & Team Details

export const teamFilterTabs = [
  { id: 'all', label: 'All Teams' },
  { id: 'Active', label: 'Active' },
  { id: 'Recruiting', label: 'Recruiting' },
  { id: 'Completed', label: 'Completed' },
];

export const teamCategoryOptions = [
  'Artificial Intelligence',
  'Web Development',
  'Data Science',
  'App Development',
  'Machine Learning',
  'Other',
];

export const teamVisibilityOptions = [
  'Public to Campus',
  'Open to All Students',
  'Invite Only',
];

export const initialTeams = [
  {
    id: 'neural-builders',
    name: 'Neural Builders',
    projectName: 'AI Study Assistant',
    description:
      'Building an intelligent study companion that makes learning more personalised.',
    category: 'Artificial Intelligence',
    status: 'Active',
    userRole: 'Frontend Developer',
    openPositions: ['Backend Developer', 'ML Testing Contributor'],
    progress: 65,
    createdAt: 'Sep 14, 2026',
    lastActivity: '2 hours ago',
    collaborationType: 'Remote',
    visibility: 'Public to Campus',
    maxSize: 6,
    members: [
      {
        id: 'rahul',
        name: 'Rahul Sharma',
        role: 'Frontend Developer',
        avatarId: 'avatar-1',
        skills: ['React', 'JavaScript', 'CSS'],
        isCurrentUser: true,
      },
      {
        id: 'aarav',
        name: 'Aarav Rao',
        role: 'ML Lead',
        avatarId: 'avatar-5',
        skills: ['Python', 'PyTorch', 'NLP'],
      },
      {
        id: 'neha',
        name: 'Neha Verma',
        role: 'AI Engineer',
        avatarId: 'avatar-4',
        skills: ['Python', 'Machine Learning', 'Data Prep'],
      },
      {
        id: 'aditi',
        name: 'Aditi Sharma',
        role: 'UI/UX Designer',
        avatarId: 'avatar-2',
        skills: ['Figma', 'UI Design', 'Prototyping'],
      },
    ],
    milestones: {
      completed: [
        'Student study habits survey',
        'Wireframes in Figma',
        'React workspace layout',
      ],
      current: ['Quiz generator UI flow', 'Note summary preview cards'],
      upcoming: ['Campus beta feedback', 'Final project demo'],
    },
    activity: [
      {
        id: 'nb-1',
        text: 'Aarav updated the study prompt guidelines.',
        time: '2 hours ago',
      },
      {
        id: 'nb-2',
        text: 'Completed milestone: React workspace layout.',
        time: 'Yesterday',
      },
      {
        id: 'nb-3',
        text: 'Aditi Sharma joined the team as UI/UX Designer.',
        time: '4 days ago',
      },
      {
        id: 'nb-4',
        text: 'Team recruitment opened for 2 open positions.',
        time: '1 week ago',
      },
    ],
  },
  {
    id: 'pixel-pioneers',
    name: 'Pixel Pioneers',
    projectName: 'Campus Connect',
    description:
      'Creating a platform where students can connect, discover events and collaborate.',
    category: 'Web Development',
    status: 'Recruiting',
    userRole: 'UI Developer',
    openPositions: ['Backend Developer', 'UI/UX Designer'],
    progress: 35,
    createdAt: 'Oct 02, 2026',
    lastActivity: '5 hours ago',
    collaborationType: 'Hybrid',
    visibility: 'Public to Campus',
    maxSize: 5,
    members: [
      {
        id: 'rahul',
        name: 'Rahul Sharma',
        role: 'UI Developer',
        avatarId: 'avatar-1',
        skills: ['HTML', 'CSS', 'React'],
        isCurrentUser: true,
      },
      {
        id: 'kabir',
        name: 'Kabir Verma',
        role: 'Product Lead',
        avatarId: 'avatar-9',
        skills: ['Product Design', 'JavaScript', 'Docs'],
      },
      {
        id: 'meera',
        name: 'Meera Nair',
        role: 'Frontend Developer',
        avatarId: 'avatar-6',
        skills: ['React', 'Tailwind CSS', 'Git'],
      },
    ],
    milestones: {
      completed: ['Club discovery checklist', 'Navigation structure'],
      current: ['Campus event feed cards', 'Club filter bar'],
      upcoming: ['Student RSVP modal', 'Mobile layout polish'],
    },
    activity: [
      {
        id: 'pp-1',
        text: 'Team recruitment started for Backend & UI/UX roles.',
        time: '5 hours ago',
      },
      {
        id: 'pp-2',
        text: 'Meera updated the event feed card spacing.',
        time: 'Yesterday',
      },
      {
        id: 'pp-3',
        text: 'Project description was updated by Kabir.',
        time: '3 days ago',
      },
    ],
  },
  {
    id: 'datacraft',
    name: 'DataCraft',
    projectName: 'DataViz',
    description:
      'Making complex datasets easier to understand through interactive visualisations.',
    category: 'Data Science',
    status: 'Active',
    userRole: 'Python Developer',
    openPositions: ['Data Visualization Designer'],
    progress: 80,
    createdAt: 'Aug 28, 2026',
    lastActivity: 'Yesterday',
    collaborationType: 'Remote',
    visibility: 'Open to All Students',
    maxSize: 6,
    members: [
      {
        id: 'rahul',
        name: 'Rahul Sharma',
        role: 'Python Developer',
        avatarId: 'avatar-1',
        skills: ['Python', 'Data Prep', 'Git'],
        isCurrentUser: true,
      },
      {
        id: 'sana',
        name: 'Sana Khan',
        role: 'Data Science Lead',
        avatarId: 'avatar-8',
        skills: ['Python', 'SQL', 'Statistics'],
      },
      {
        id: 'arjun',
        name: 'Arjun Mehta',
        role: 'Frontend Developer',
        avatarId: 'avatar-3',
        skills: ['React', 'SVG Charts', 'CSS'],
      },
      {
        id: 'rohan',
        name: 'Rohan Das',
        role: 'Backend Developer',
        avatarId: 'avatar-7',
        skills: ['Python', 'SQL', 'APIs'],
      },
      {
        id: 'ananya',
        name: 'Ananya Roy',
        role: 'UX Researcher',
        avatarId: 'avatar-10',
        skills: ['User Testing', 'Figma', 'Copywriting'],
      },
    ],
    milestones: {
      completed: [
        'CSV parser prototype',
        'Chart colour palette',
        'Summary metrics cards',
        'Responsive table preview',
      ],
      current: ['Interactive chart hover tooltips'],
      upcoming: ['Export chart snapshot'],
    },
    activity: [
      {
        id: 'dc-1',
        text: 'Completed milestone: Responsive table preview.',
        time: 'Yesterday',
      },
      {
        id: 'dc-2',
        text: 'Sana shared three sample lab datasets.',
        time: '3 days ago',
      },
      {
        id: 'dc-3',
        text: 'Ananya joined the team as UX Researcher.',
        time: '1 week ago',
      },
    ],
  },
  {
    id: 'code-collective',
    name: 'Code Collective',
    projectName: 'Smart Expense Tracker',
    description:
      'Developing a simple expense management application for students.',
    category: 'Web Development',
    status: 'Completed',
    userRole: 'Developer',
    openPositions: [],
    progress: 100,
    createdAt: 'Jul 19, 2026',
    lastActivity: '4 days ago',
    collaborationType: 'Remote',
    visibility: 'Public to Campus',
    maxSize: 4,
    members: [
      {
        id: 'rahul',
        name: 'Rahul Sharma',
        role: 'Developer',
        avatarId: 'avatar-1',
        skills: ['JavaScript', 'React', 'CSS'],
        isCurrentUser: true,
      },
      {
        id: 'dev',
        name: 'Dev Patel',
        role: 'Frontend Developer',
        avatarId: 'avatar-7',
        skills: ['React', 'State', 'Tailwind CSS'],
      },
      {
        id: 'tara',
        name: 'Tara Sen',
        role: 'UI Designer',
        avatarId: 'avatar-8',
        skills: ['UI Design', 'Icons', 'Accessibility'],
      },
      {
        id: 'kabir-c',
        name: 'Kabir Verma',
        role: 'QA & Docs',
        avatarId: 'avatar-9',
        skills: ['Testing', 'Git', 'Documentation'],
      },
    ],
    milestones: {
      completed: [
        'Daily expense input form',
        'Monthly category breakdown',
        'Local storage persistence',
        'Final semester showcase',
      ],
      current: [],
      upcoming: [],
    },
    activity: [
      {
        id: 'cc-1',
        text: 'Milestone "Final semester showcase" was completed.',
        time: '4 days ago',
      },
      {
        id: 'cc-2',
        text: 'Tara polished mobile card spacing.',
        time: '1 week ago',
      },
      {
        id: 'cc-3',
        text: 'Project status changed to Completed.',
        time: '1 week ago',
      },
    ],
  },
];

export const initialInvitations = [
  {
    id: 'inv-vectorforge',
    teamId: 'vectorforge',
    teamName: 'VectorForge',
    projectName: 'AI Resume Analyzer',
    description:
      'Building a helpful resume feedback companion tailored for first-year and second-year internship seekers.',
    category: 'Artificial Intelligence',
    invitedBy: 'Sana Khan',
    inviterAvatarId: 'avatar-6',
    invitedRole: 'Frontend & AI Contributor',
    invitedAt: '2 hours ago',
    collaborationType: 'Remote',
    progress: 45,
    openPositions: ['Machine Learning Developer', 'UI/UX Designer'],
    existingMembers: [
      {
        id: 'sana-vf',
        name: 'Sana Khan',
        role: 'Team Lead',
        avatarId: 'avatar-6',
        skills: ['Python', 'NLP', 'SQL'],
      },
      {
        id: 'neha-vf',
        name: 'Neha Verma',
        role: 'ML Developer',
        avatarId: 'avatar-4',
        skills: ['Machine Learning', 'Python', 'FastAPI'],
      },
      {
        id: 'dev-vf',
        name: 'Dev Patel',
        role: 'UI Engineer',
        avatarId: 'avatar-7',
        skills: ['React', 'JavaScript', 'CSS'],
      },
    ],
  },
  {
    id: 'inv-campusloop',
    teamId: 'campusloop',
    teamName: 'CampusLoop',
    projectName: 'CampusRide Pool',
    description:
      'Helping students coordinate verified weekend rides, hackathon carpools, and station drops smoothly.',
    category: 'Web Development',
    invitedBy: 'Arjun Mehta',
    inviterAvatarId: 'avatar-3',
    invitedRole: 'React Developer',
    invitedAt: 'Yesterday',
    collaborationType: 'Hybrid',
    progress: 30,
    openPositions: ['Backend Developer'],
    existingMembers: [
      {
        id: 'arjun-cl',
        name: 'Arjun Mehta',
        role: 'Frontend Lead',
        avatarId: 'avatar-3',
        skills: ['React', 'Maps UI', 'JavaScript'],
      },
      {
        id: 'meera-cl',
        name: 'Meera Nair',
        role: 'Product Designer',
        avatarId: 'avatar-2',
        skills: ['Figma', 'User Flows', 'CSS'],
      },
    ],
  },
];
