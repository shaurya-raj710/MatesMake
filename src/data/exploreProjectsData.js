// Sample marketplace projects and filter constants for MatesMake Explore Projects

export const exploreCategoryOptions = [
  'Artificial Intelligence',
  'Web Development',
  'App Development',
  'Machine Learning',
  'Data Science',
  'Blockchain',
  'Game Development',
  'Other',
];

export const exploreStatusOptions = ['Recruiting', 'In Progress', 'Completed'];

export const exploreDifficultyOptions = ['Beginner', 'Intermediate', 'Advanced'];

export const exploreCollaborationOptions = ['Remote', 'In-person', 'Hybrid'];

export const exploreSkillOptions = [
  'Python',
  'JavaScript',
  'React',
  'UI/UX Design',
  'Machine Learning',
  'Java',
  'SQL',
  'Other',
];

export const exploreSortOptions = [
  { id: 'recent', label: 'Recently Added' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'updated', label: 'Recently Updated' },
];

export const initialExploreProjects = [
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant',
    shortDescription:
      'An AI-powered study companion that helps students understand concepts, generate quizzes and revise more effectively.',
    detailedDescription:
      'Built for college students juggling dense lecture notes and past papers. Upload topic summaries to generate quick revision flashcards and practice quizzes with teammates.',
    category: 'Artificial Intelligence',
    skills: ['Python', 'Machine Learning', 'React'],
    difficulty: 'Intermediate',
    status: 'Recruiting',
    collaborationType: 'Remote',
    teamMembers: 3,
    openPositions: 2,
    creatorName: 'Aarav Rao',
    creatorAvatarId: 'avatar-1',
    postedLabel: '2 days ago',
    createdTimestamp: 1796380000000,
    updatedTimestamp: 1796550000000,
    popularity: 95,
  },
  {
    id: 'smart-expense-tracker',
    title: 'Smart Expense Tracker',
    shortDescription:
      'A simple application that helps students track expenses, manage budgets and understand their spending habits.',
    detailedDescription:
      'Designed around monthly hostel and campus budgets with clear category breakdowns, split-bill notes, and clean visual summaries.',
    category: 'Web Development',
    skills: ['JavaScript', 'React', 'CSS'],
    difficulty: 'Beginner',
    status: 'Recruiting',
    collaborationType: 'Remote',
    teamMembers: 2,
    openPositions: 1,
    creatorName: 'Meera Nair',
    creatorAvatarId: 'avatar-2',
    postedLabel: '3 days ago',
    createdTimestamp: 1796300000000,
    updatedTimestamp: 1796470000000,
    popularity: 88,
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    shortDescription:
      'A platform that helps students discover college events, connect with others and stay updated.',
    detailedDescription:
      'A central hub for club meetups, hackathon announcements, and student study groups across campus departments.',
    category: 'Web Development',
    skills: ['React', 'UI/UX Design', 'JavaScript'],
    difficulty: 'Intermediate',
    status: 'Recruiting',
    collaborationType: 'Hybrid',
    teamMembers: 4,
    openPositions: 3,
    creatorName: 'Kabir Verma',
    creatorAvatarId: 'avatar-5',
    postedLabel: '1 day ago',
    createdTimestamp: 1796460000000,
    updatedTimestamp: 1796545000000,
    popularity: 92,
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    shortDescription:
      'A tool that analyses resumes and provides suggestions to improve their structure and relevance.',
    detailedDescription:
      'Helps students prepare internship applications by checking readability, keyword balance, and project impact descriptions.',
    category: 'Artificial Intelligence',
    skills: ['Python', 'NLP', 'Machine Learning'],
    difficulty: 'Advanced',
    status: 'Recruiting',
    collaborationType: 'Remote',
    teamMembers: 3,
    openPositions: 2,
    creatorName: 'Neha Verma',
    creatorAvatarId: 'avatar-4',
    postedLabel: '5 days ago',
    createdTimestamp: 1796120000000,
    updatedTimestamp: 1796390000000,
    popularity: 90,
  },
  {
    id: 'fitness-habit-tracker',
    title: 'Fitness Habit Tracker',
    shortDescription:
      'A lightweight application for tracking daily habits, activities and personal progress.',
    detailedDescription:
      'A distraction-free mobile-friendly tracker for water intake, sleep consistency, workouts, and study streaks.',
    category: 'App Development',
    skills: ['JavaScript', 'React', 'UI/UX Design'],
    difficulty: 'Beginner',
    status: 'In Progress',
    collaborationType: 'Hybrid',
    teamMembers: 4,
    openPositions: 0,
    creatorName: 'Arjun Mehta',
    creatorAvatarId: 'avatar-3',
    postedLabel: '6 days ago',
    createdTimestamp: 1796040000000,
    updatedTimestamp: 1796540000000,
    popularity: 84,
  },
  {
    id: 'dataviz',
    title: 'DataViz',
    shortDescription:
      'An interactive platform that converts datasets into simple and meaningful visualisations.',
    detailedDescription:
      'Upload CSV tables from lab experiments or open datasets and explore clean, exportable charts without heavy setup.',
    category: 'Data Science',
    skills: ['Python', 'SQL', 'Data Visualization'],
    difficulty: 'Intermediate',
    status: 'Recruiting',
    collaborationType: 'Remote',
    teamMembers: 2,
    openPositions: 2,
    creatorName: 'Sana Khan',
    creatorAvatarId: 'avatar-6',
    postedLabel: '4 days ago',
    createdTimestamp: 1796210000000,
    updatedTimestamp: 1796480000000,
    popularity: 86,
  },
  {
    id: 'pixelquest-campus',
    title: 'PixelQuest Campus',
    shortDescription:
      'A 2D pixel adventure mini-game set inside an interactive college campus map.',
    detailedDescription:
      'Students explore classrooms, solve quick logic puzzles, and unlock club trivia badges built with lightweight web canvas.',
    category: 'Game Development',
    skills: ['JavaScript', 'UI/UX Design', 'HTML'],
    difficulty: 'Beginner',
    status: 'Recruiting',
    collaborationType: 'In-person',
    teamMembers: 2,
    openPositions: 2,
    creatorName: 'Dev Patel',
    creatorAvatarId: 'avatar-7',
    postedLabel: '7 days ago',
    createdTimestamp: 1795950000000,
    updatedTimestamp: 1796250000000,
    popularity: 79,
  },
  {
    id: 'opencert-ledger',
    title: 'OpenCert Ledger',
    shortDescription:
      'A tamper-evident verification portal for student hackathon participation and club badges.',
    detailedDescription:
      'Lets student organizers issue verifiable digital certificates for workshops and campus hackathons.',
    category: 'Blockchain',
    skills: ['JavaScript', 'React', 'SQL'],
    difficulty: 'Advanced',
    status: 'Completed',
    collaborationType: 'Remote',
    teamMembers: 3,
    openPositions: 0,
    creatorName: 'Tara Sen',
    creatorAvatarId: 'avatar-8',
    postedLabel: '10 days ago',
    createdTimestamp: 1795700000000,
    updatedTimestamp: 1796180000000,
    popularity: 81,
  },
  {
    id: 'skillmatch-engine',
    title: 'SkillMatch Engine',
    shortDescription:
      'A lightweight recommendation service that matches students with complementary project skills.',
    detailedDescription:
      'Experiments with cosine similarity and tag weights on sample student profiles to suggest balanced project teams.',
    category: 'Machine Learning',
    skills: ['Python', 'Machine Learning', 'SQL'],
    difficulty: 'Intermediate',
    status: 'In Progress',
    collaborationType: 'In-person',
    teamMembers: 3,
    openPositions: 1,
    creatorName: 'Rohan Das',
    creatorAvatarId: 'avatar-9',
    postedLabel: '12 hours ago',
    createdTimestamp: 1796510000000,
    updatedTimestamp: 1796555000000,
    popularity: 87,
  },
  {
    id: 'studybuddy-notes',
    title: 'StudyBuddy Notes',
    shortDescription:
      'A structured Java desktop and web utility for organizing semester lab manuals and snippets.',
    detailedDescription:
      'Helps first-year engineering students keep lab exercises, formulas, and shared study guides neatly indexed.',
    category: 'Other',
    skills: ['Java', 'SQL', 'UI/UX Design'],
    difficulty: 'Beginner',
    status: 'Recruiting',
    collaborationType: 'In-person',
    teamMembers: 2,
    openPositions: 2,
    creatorName: 'Ananya Roy',
    creatorAvatarId: 'avatar-10',
    postedLabel: '3 hours ago',
    createdTimestamp: 1796548000000,
    updatedTimestamp: 1796558000000,
    popularity: 83,
  },
];
