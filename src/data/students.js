// Sample student, stats, and activity data for MakeMates v0.2 Dashboard.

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
    tone: 'peach',
    note: 'In progress this semester',
  },
  {
    id: 'connections',
    label: 'Connections',
    value: '08',
    tone: 'rose',
    note: 'Student builders in network',
  },
  {
    id: 'pending-requests',
    label: 'Pending Requests',
    value: '03',
    tone: 'sky',
    note: 'Waiting for response',
  },
  {
    id: 'recommended-projects',
    label: 'Recommended Projects',
    value: '06',
    tone: 'indigo',
    note: 'Matched to your interests',
  },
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
    dotColor: 'bg-[#FF6B2C]',
  },
  {
    id: 'act-2',
    text: 'A new project was added.',
    time: 'Yesterday',
    dotColor: 'bg-[#1F3EFF]',
  },
  {
    id: 'act-3',
    text: 'A team invitation was accepted.',
    time: '3 days ago',
    dotColor: 'bg-emerald-400',
  },
  {
    id: 'act-4',
    text: 'Your skills profile was updated.',
    time: '5 days ago',
    dotColor: 'bg-amber-300',
  },
];
