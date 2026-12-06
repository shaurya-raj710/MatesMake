// Sample project data for MakeMates landing page (v0.1) and dashboard (v0.2).

export const projectCategories = [
  'All',
  'AI & ML',
  'Web Dev',
  'Campus Tech',
  'Design & IoT',
];

export const featuredProjects = [
  {
    id: 'studysync-ai',
    number: '01',
    title: 'StudySync AI',
    category: 'AI & ML',
    description:
      'An open-source study companion that turns messy lecture PDFs and lab notes into interactive concept quizzes and flashcards.',
    skills: ['Python', 'React', 'Prompt Design', 'UI/UX'],
    matesJoined: '2 mates building',
    vibe: 'Beginner Friendly',
  },
  {
    id: 'campus-skillswap',
    number: '02',
    title: 'Campus SkillSwap',
    category: 'Web Dev',
    description:
      'A peer-to-peer skill exchange where students share quick help sessions across coding, CAD, video editing, and math.',
    skills: ['JavaScript', 'Tailwind CSS', 'React', 'Figma'],
    matesJoined: '2 mates building',
    vibe: 'Open to Explore',
  },
  {
    id: 'campusride-pool',
    number: '03',
    title: 'CampusRide Pool',
    category: 'Campus Tech',
    description:
      'Verified student carpool and transit matching for weekend trips, hackathons, and station drops with easy ride coordination.',
    skills: ['React', 'Maps API', 'Product Design', 'Node.js'],
    matesJoined: '3 mates building',
    vibe: 'Campus Idea',
  },
  {
    id: 'ecobin-vision',
    number: '04',
    title: 'EcoBin Vision',
    category: 'Design & IoT',
    description:
      'A low-cost camera and Raspberry Pi smart bin prototype that identifies campus recyclables and displays fun sorting stats.',
    skills: ['Computer Vision', 'Arduino / Pi', 'Python', '3D Design'],
    matesJoined: '3 mates building',
    vibe: 'Hands-on Prototype',
  },
  {
    id: 'codepeer-club',
    number: '05',
    title: 'CodePeer Review',
    category: 'Web Dev',
    description:
      'A friendly beginner hangout where student developers share mini-projects and get supportive feedback from fellow learners.',
    skills: ['HTML & CSS', 'JavaScript', 'Git', 'Writing'],
    matesJoined: '2 mates building',
    vibe: 'First-Year Friendly',
  },
  {
    id: 'signbridge-live',
    number: '06',
    title: 'SignBridge Live',
    category: 'AI & ML',
    description:
      'A lightweight browser webcam tool that translates basic classroom hand gestures into live captions to make study groups more inclusive.',
    skills: ['TensorFlow.js', 'WebRTC', 'Tailwind CSS', 'Accessibility'],
    matesJoined: '2 mates building',
    vibe: 'Social Impact',
  },
];

// Recommended projects shown on the v0.2 Student Dashboard
export const recommendedProjects = [
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant',
    category: 'Artificial Intelligence',
    description:
      'A smart study companion that helps students organize and understand their learning materials.',
    skills: ['Python', 'Machine Learning', 'React'],
    teamMembers: 3,
    status: 'Looking for teammates',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#2563EB]',
  },
  {
    id: 'smart-expense-tracker',
    title: 'Smart Expense Tracker',
    category: 'Web Development',
    description:
      'A simple application to help students manage and track their daily expenses.',
    skills: ['JavaScript', 'React', 'CSS'],
    teamMembers: 2,
    status: 'Looking for teammates',
    accentBg: 'bg-[#FEF2F2]',
    accentText: 'text-[#E62E2D]',
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    category: 'Social Platform',
    description:
      'A platform that helps students discover events, communities and activities on campus.',
    skills: ['HTML', 'CSS', 'JavaScript'],
    teamMembers: 4,
    status: 'Looking for teammates',
    accentBg: 'bg-[#F1F3F6]',
    accentText: 'text-[#0F1115]',
  },
];
