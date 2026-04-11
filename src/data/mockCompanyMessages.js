import avatar1 from '../assets/presenter.png'
import avatar2 from '../assets/universities.png'
import avatar3 from '../assets/how-it-works.png'
import avatar4 from '../assets/question.png'

export const mockCompanyMessages = [
  {
    id: 'thread-001',
    candidateName: 'Assia Dib',
    internshipTitle: 'Software engineering Intern',
    appliedDate: 'nov 21,2025',
    avatar: avatar1,
    unreadCount: 2,
    archived: false,
    preview: 'Thanks! I’ll let you know if I have any other que...',
    updatedAt: '2 hours ago',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hello, thank you for reviewing my profile.', time: '9:30 A.M' },
      { id: 'm2', sender: 'me', text: 'We liked your application and may contact you soon.', time: '9:45 A.M' },
      { id: 'm3', sender: 'them', text: 'Thanks! I’ll let you know if I have any other questions.', time: '10:00 A.M' },
    ],
  },
  {
    id: 'thread-002',
    candidateName: 'Chakib Rouribi',
    internshipTitle: 'Software engineering Intern',
    appliedDate: 'nov 21,2025',
    avatar: avatar2,
    unreadCount: 1,
    archived: false,
    preview: 'Thanks! I’ll let you know if I have any other que...',
    updatedAt: '2 hours ago',
    messages: [
      { id: 'm1', sender: 'them', text: 'Thank you for the update.', time: '8:15 A.M' },
    ],
  },
  {
    id: 'thread-003',
    candidateName: 'Malak Dib',
    internshipTitle: 'AI research Intern',
    appliedDate: 'nov 20,2025',
    avatar: avatar3,
    unreadCount: 0,
    archived: false,
    preview: 'Thanks! I’ll let you know if I have any other que...',
    updatedAt: 'yesterday',
    messages: [
      { id: 'm1', sender: 'them', text: 'Can you share more about the timeline?', time: '5:30 P.M' },
    ],
  },
  {
    id: 'thread-004',
    candidateName: 'Khawla bouguerra',
    internshipTitle: 'UI/UX design Intern',
    appliedDate: 'nov 18,2025',
    avatar: avatar4,
    unreadCount: 0,
    archived: true,
    preview: 'Thanks! I’ll let you know if I have any other que...',
    updatedAt: 'yesterday',
    messages: [
      { id: 'm1', sender: 'them', text: 'Thanks for the clarification.', time: '6:20 P.M' },
    ],
  },
]