import logo from '../assets/logo.png'
import recruiterAvatar from '../assets/presenter.png'
import { createCompanyModel } from '../models/companyModel'

export const mockCompanies = [
  createCompanyModel({
    id: 'comp-001',
    companyName: 'Innovatech',
    email: 'contact@innovatech.com',
    password: '123456',
    recruiterName: 'David Kamel',
    recruiterAvatar: recruiterAvatar,
    recruiterPosition: 'HR Manager',
    phone: '+213 798653412',
    country: 'Algeria',
    linkedin: 'https://linkedin.com/company/innovatech',
    logo,
    industry: 'Information Technology',
    location: 'Algeria, Constantine',
    website: 'www.innovatech.com',
    address: '123 tech street, Constantine, Algeria',
    description:
      'Innovatech is a growing technology company focused on software engineering, web platforms, and digital innovation. We provide a collaborative internship environment where students can learn from real company workflows.',
  }),
]