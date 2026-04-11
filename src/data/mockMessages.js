import recruiterAvatar from '../assets/hero-students.png'
import companyLogo from '../assets/algerie-poste.png'

export const mockMessages = [
  {
    id: 'msg-001',
    company: 'Baridimob',
    recruiter: 'Mounib Benamira',
    role: 'Recruiter',
    logo: companyLogo,
    avatar: recruiterAvatar,
    preview: 'congratulations Mounib! your...',
    time: '2m',
    messages: [
      {
        id: 'm-1',
        sender: 'them',
        text: 'Hello Assia, we reviewed your application.',
        time: '2m ago',
      },
      {
        id: 'm-2',
        sender: 'them',
        text: 'Your profile looks promising.',
        time: '2m ago',
      },
      {
        id: 'm-3',
        sender: 'me',
        text: 'Thank you for your feedback.',
        time: '12:30 PM',
      },
    ],
  },
]