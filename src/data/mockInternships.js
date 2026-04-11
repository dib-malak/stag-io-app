import baridimobLogo from '../assets/algerie-poste.png'
import ooredooLogo from '../assets/ooredoo.png'
import yassirLogo from '../assets/yassir.png'
import condorLogo from '../assets/condor.png'
import djezzyLogo from '../assets/djezzy.png'

export const mockInternships = [
  {
    id: 'int-001',
    company: 'Baridimob',
    title: 'Software Engineering Intern',
    location: 'Constantine, Alger',
    wilaya: 'Constantine',
    type: 'Remote',
    logo: baridimobLogo,
    skills: ['Java', 'Node.js', 'UI/UX'],
    postedAt: '2 days ago',
    status: 'recommended',
    description:
      'Join Baridimob as a Software Engineering Intern and contribute to modern digital services. You will collaborate with product and engineering teams and work on real-world features.',
    requirements: [
      'Good understanding of programming fundamentals',
      'Basic knowledge of Java or Node.js',
      'Interest in UI/UX and web applications',
      'Good communication and teamwork',
    ],
    responsibilities: [
      'Assist in frontend and backend feature implementation',
      'Participate in debugging and testing',
      'Collaborate with mentors and team members',
      'Document progress and technical tasks',
    ],
  },
  {
    id: 'int-002',
    company: 'Ooredoo',
    title: 'Software Engineering Intern',
    location: 'Constantine, Alger',
    wilaya: 'Constantine',
    type: 'On-site',
    logo: ooredooLogo,
    skills: ['TypeScript', 'React', 'REST API'],
    postedAt: '2 days ago',
    status: 'recommended',
    description:
      'Work with Ooredoo digital teams on internal tools and user-facing platforms.',
    requirements: [
      'Frontend basics',
      'React knowledge',
      'Good problem-solving skills',
    ],
    responsibilities: [
      'Build UI modules',
      'Test app flows',
      'Support sprint tasks',
    ],
  },
  {
    id: 'int-003',
    company: 'Yassir',
    title: 'Marketing Intern',
    location: 'Constantine, Alger',
    wilaya: 'Constantine',
    type: 'Remote',
    logo: yassirLogo,
    skills: ['Marketing', 'Content', 'Communication'],
    postedAt: '2 days ago',
    status: 'recommended',
    description:
      'Support growth and marketing activities with the Yassir team.',
    requirements: [
      'Communication skills',
      'Content writing basics',
      'Social media understanding',
    ],
    responsibilities: [
      'Help prepare campaigns',
      'Track marketing performance',
      'Assist with communication tasks',
    ],
  },
  {
    id: 'int-004',
    company: 'Condor',
    title: 'Frontend Development Internship',
    location: 'Annaba',
    wilaya: 'Annaba',
    type: 'Full-time',
    logo: condorLogo,
    skills: ['React', 'JavaScript', 'CSS'],
    postedAt: '1 day ago',
    status: 'new',
    description:
      'Frontend internship focused on building modern interfaces for internal dashboards.',
    requirements: [
      'HTML/CSS/JS',
      'React basics',
      'Attention to detail',
    ],
    responsibilities: [
      'Translate UI designs into code',
      'Improve responsiveness',
      'Fix styling issues',
    ],
  },
  {
    id: 'int-005',
    company: 'Djezzy',
    title: 'UI/UX Internship',
    location: 'Setif',
    wilaya: 'Setif',
    type: 'Part-time',
    logo: djezzyLogo,
    skills: ['Figma', 'UI/UX', 'Research'],
    postedAt: '3 days ago',
    status: 'saved',
    description:
      'UI/UX internship to support product research and interface design.',
    requirements: [
      'Figma knowledge',
      'Basic UX research understanding',
      'Design thinking mindset',
    ],
    responsibilities: [
      'Assist in design systems',
      'Build interface mockups',
      'Support usability tasks',
    ],
  },
]