import { getStorageData, setStorageData, STORAGE_KEYS } from './localStorage'
import { mockCompanies } from '../data/mockCompanies'
import { mockCompanyOffers } from '../data/mockCompanyOffers'
import { mockCompanyApplications } from '../data/mockCompanyApplications'
import { mockCompanyCandidates } from '../data/mockCompanyCandidates'
import { mockCompanyMessages } from '../data/mockCompanyMessages'
import { mockCompanyNotifications } from '../data/mockCompanyNotifications'

export const COMPANY_UPDATED_EVENT = 'stagio-company-updated'

export const emitCompanyUpdated = () => {
  window.dispatchEvent(new CustomEvent(COMPANY_UPDATED_EVENT))
}

export const initializeCompanyStorage = () => {
  const companies = getStorageData(STORAGE_KEYS.COMPANIES, [])

  if (!companies || companies.length === 0) {
    setStorageData(STORAGE_KEYS.COMPANIES, mockCompanies)
  } else {
    const demoCompany = mockCompanies[0]

    const companyExists = companies.some(
      (company) =>
        company.email?.trim().toLowerCase() ===
        demoCompany.email?.trim().toLowerCase(),
    )

    if (!companyExists) {
      setStorageData(STORAGE_KEYS.COMPANIES, [...companies, demoCompany])
    }
  }

  const offers = getStorageData(STORAGE_KEYS.COMPANY_OFFERS, [])
  if (!offers || offers.length === 0) {
    setStorageData(STORAGE_KEYS.COMPANY_OFFERS, mockCompanyOffers)
  }

  const applications = getStorageData(STORAGE_KEYS.COMPANY_APPLICATIONS, [])
  if (!applications || applications.length === 0) {
    setStorageData(STORAGE_KEYS.COMPANY_APPLICATIONS, mockCompanyApplications)
  }

  const candidates = getStorageData(STORAGE_KEYS.COMPANY_CANDIDATES, [])
  if (!candidates || candidates.length === 0) {
    setStorageData(STORAGE_KEYS.COMPANY_CANDIDATES, mockCompanyCandidates)
  }

  const messages = getStorageData(STORAGE_KEYS.COMPANY_MESSAGES, [])
  if (!messages || messages.length === 0) {
    setStorageData(STORAGE_KEYS.COMPANY_MESSAGES, mockCompanyMessages)
  }

  const notifications = getStorageData(STORAGE_KEYS.COMPANY_NOTIFICATIONS, [])
  if (!notifications || notifications.length === 0) {
    setStorageData(
      STORAGE_KEYS.COMPANY_NOTIFICATIONS,
      mockCompanyNotifications,
    )
  }
}

export const getAllCompanies = () => {
  initializeCompanyStorage()
  return getStorageData(STORAGE_KEYS.COMPANIES, [])
}

export const getCurrentCompany = () => {
  initializeCompanyStorage()
  const currentCompany = getStorageData(STORAGE_KEYS.CURRENT_COMPANY, null)
  if (!currentCompany) return null

  const companies = getAllCompanies()
  const found = companies.find((company) => company.id === currentCompany.id)

  if (!found) return currentCompany

  const merged = { ...currentCompany, ...found }
  setStorageData(STORAGE_KEYS.CURRENT_COMPANY, merged)
  return merged
}

export const updateCurrentCompany = (updatedCompany) => {
  initializeCompanyStorage()
  const companies = getAllCompanies()

  const updatedCompanies = companies.map((company) =>
    company.id === updatedCompany.id ? { ...company, ...updatedCompany } : company,
  )

  setStorageData(STORAGE_KEYS.COMPANIES, updatedCompanies)
  setStorageData(STORAGE_KEYS.CURRENT_COMPANY, updatedCompany)
  emitCompanyUpdated()
}

export const getCompanyOffers = () => {
  initializeCompanyStorage()
  return getStorageData(STORAGE_KEYS.COMPANY_OFFERS, [])
}

export const setCompanyOffers = (offers) => {
  setStorageData(STORAGE_KEYS.COMPANY_OFFERS, offers)
  emitCompanyUpdated()
}

export const getCompanyApplications = () => {
  initializeCompanyStorage()
  return getStorageData(STORAGE_KEYS.COMPANY_APPLICATIONS, [])
}

export const setCompanyApplications = (applications) => {
  setStorageData(STORAGE_KEYS.COMPANY_APPLICATIONS, applications)
  emitCompanyUpdated()
}

export const getCompanyCandidates = () => {
  initializeCompanyStorage()
  return getStorageData(STORAGE_KEYS.COMPANY_CANDIDATES, [])
}

export const setCompanyCandidates = (candidates) => {
  setStorageData(STORAGE_KEYS.COMPANY_CANDIDATES, candidates)
  emitCompanyUpdated()
}

export const getCompanyMessages = () => {
  initializeCompanyStorage()
  return getStorageData(STORAGE_KEYS.COMPANY_MESSAGES, [])
}

export const setCompanyMessages = (messages) => {
  setStorageData(STORAGE_KEYS.COMPANY_MESSAGES, messages)
  emitCompanyUpdated()
}

export const getCompanyNotifications = () => {
  initializeCompanyStorage()
  return getStorageData(
    STORAGE_KEYS.COMPANY_NOTIFICATIONS,
    mockCompanyNotifications,
  )
}

export const setCompanyNotifications = (notifications) => {
  setStorageData(STORAGE_KEYS.COMPANY_NOTIFICATIONS, notifications)
  emitCompanyUpdated()
}