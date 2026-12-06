// Sample student, stats, weekly rhythm, and activity data for MatesMake v0.2 Dashboard.

export const currentStudent = {
  id: 'rahul',
  name: 'Rahul',
  program: 'B.Tech AI · Sem 1',
  avatarVariant: 'rahul',
  skills: ['Python', 'HTML & CSS', 'JavaScript'],
  interests: ['AI Tools', 'Web Apps', 'Hackathons'],
};

export const dashboardStats = [
  {
    id: 'active-projects',
    label: 'Active Projects',
    value: '04',
    tone: 'blue',
    note: 'Active this term',
  },
  {
    id: 'connections',
    label: 'Connections',
    value: '08',
    tone: 'red',
    note: 'Mates connected',
  },
  {
    id: 'pending-requests',
    label: 'Pending Requests',
    value: '03',
    tone: 'black',
    note: 'Awaiting reply',
  },
  {
    id: 'recommended-projects',
    label: 'Recommended Projects',
    value: '06',
    tone: 'blue',
    note: 'Matched to you',
  },
];

// Weekly collaboration rhythm (sample visual data)
export const weeklyRhythm = [
  { day: 'Mon', ideas: 28, building: 24, pairing: 16 },
  { day: 'Tue', ideas: 22, building: 34, pairing: 20 },
  { day: 'Wed', ideas: 18, building: 28, pairing: 26 },
  { day: 'Thu', ideas: 26, building: 32, pairing: 22 },
  { day: 'Fri', ideas: 20, building: 24, pairing: 30 },
  { day: 'Sat', ideas: 30, building: 36, pairing: 24 },
  { day: 'Sun', ideas: 24, building: 22, pairing: 18 },
];

export const recommendedTeammates = [
  {
    id: 'aditi-sharma',
    name: 'Aditi Sharma',
    role: 'UI/UX Designer',
    skills: ['Figma', 'UI Design', 'Prototyping'],
    avatarVariant: 'aditi',
  },
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Frontend Developer',
    skills: ['React', 'JavaScript', 'CSS'],
    avatarVariant: 'arjun',
  },
  {
    id: 'neha-verma',
    name: 'Neha Verma',
    role: 'AI/ML Enthusiast',
    skills: ['Python', 'Machine Learning', 'Data Analysis'],
    avatarVariant: 'neha',
  },
];

export const recentActivities = [
  {
    id: 'act-1',
    text: 'A collaboration request was received.',
    time: '2 hours ago',
    dotColor: 'bg-[#E62E2D]',
  },
  {
    id: 'act-2',
    text: 'A new project was added.',
    time: 'Yesterday',
    dotColor: 'bg-[#2563EB]',
  },
  {
    id: 'act-3',
    text: 'A team invitation was accepted.',
    time: '3 days ago',
    dotColor: 'bg-white',
  },
  {
    id: 'act-4',
    text: 'Your skills profile was updated.',
    time: '5 days ago',
    dotColor: 'bg-[#2563EB]',
  },
];
