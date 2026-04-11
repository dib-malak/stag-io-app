import { createCompanyModel } from '../models/companyModel'
import { getStorageData, setStorageData, STORAGE_KEYS } from './localStorage'
import {
  emitCompanyUpdated,
  getAllCompanies,
  initializeCompanyStorage,
} from './companyStorage'
import logo from '../assets/logo.png'
import recruiterAvatar from '../assets/presenter.png'

export const loginCompany = ({ email, password }) => {
  initializeCompanyStorage()

  const normalizedEmail = email.trim().toLowerCase()
  const normalizedPassword = password.trim()

  const companies = getAllCompanies()
  const foundCompany = companies.find(
    (company) =>
      company.email?.trim().toLowerCase() === normalizedEmail &&
      company.password?.trim() === normalizedPassword,
  )

  if (!foundCompany) {
    return {
      success: false,
      message: 'Invalid company email or password',
    }
  }

  setStorageData(STORAGE_KEYS.CURRENT_COMPANY, foundCompany)
  emitCompanyUpdated()

  return {
    success: true,
    company: foundCompany,
  }
}

export const registerCompany = (companyData) => {
  initializeCompanyStorage()

  const companies = getStorageData(STORAGE_KEYS.COMPANIES, [])
  const existingCompany = companies.find(
    (company) =>
      company.email?.trim().toLowerCase() ===
      companyData.email?.trim().toLowerCase(),
  )

  if (existingCompany) {
    return {
      success: false,
      message: 'This email is already registered',
    }
  }

  const newCompany = createCompanyModel({
    id: `comp-${Date.now()}`,
    companyName: companyData.companyName,
    email: companyData.email.trim(),
    password: companyData.password.trim(),
    recruiterName: companyData.recruiterName || 'Company Recruiter',
    recruiterAvatar: recruiterAvatar,
    recruiterPosition: companyData.recruiterPosition || 'HR Manager',
    phone: companyData.phone || '',
    country: companyData.country || 'Algeria',
    linkedin: companyData.linkedin || '',
    logo: logo,
    industry: companyData.industry || '',
    location: companyData.location || '',
    website: companyData.website || '',
    address: companyData.address || '',
    description: companyData.description || '',
  })

  const updatedCompanies = [...companies, newCompany]
  setStorageData(STORAGE_KEYS.COMPANIES, updatedCompanies)
  setStorageData(STORAGE_KEYS.CURRENT_COMPANY, newCompany)
  emitCompanyUpdated()

  return {
    success: true,
    company: newCompany,
  }
}

export const logoutCompany = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_COMPANY)
  emitCompanyUpdated()
}