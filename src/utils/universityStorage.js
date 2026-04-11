import {
  mockUniversityAdmin,
  mockUniversityDashboard,
  mockUniversityStudents,
  mockUniversityCompanies,
  mockUniversityInternships,
  mockUniversityAgreements,
  mockUniversityValidations,
  mockUniversityAgreementQueue,
  mockUniversitySettings,
  mockUniversityTopCompanies,
} from '../data/mockUniversityData'

const KEYS = {
  ADMIN: 'stagio_university_admin',
  CURRENT_ADMIN: 'stagio_university_current_admin',
  DASHBOARD: 'stagio_university_dashboard',
  STUDENTS: 'stagio_university_students',
  COMPANIES: 'stagio_university_companies',
  INTERNSHIPS: 'stagio_university_internships',
  AGREEMENTS: 'stagio_university_agreements',
  VALIDATIONS: 'stagio_university_validations',
  AGREEMENT_QUEUE: 'stagio_university_agreement_queue',
  SETTINGS: 'stagio_university_settings',
  TOP_COMPANIES: 'stagio_university_top_companies',
}

const getData = (key, fallback) => {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : fallback
}

const setData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const initializeUniversityStorage = () => {
  if (!localStorage.getItem(KEYS.ADMIN)) setData(KEYS.ADMIN, [mockUniversityAdmin])
  if (!localStorage.getItem(KEYS.DASHBOARD)) setData(KEYS.DASHBOARD, mockUniversityDashboard)
  if (!localStorage.getItem(KEYS.STUDENTS)) setData(KEYS.STUDENTS, mockUniversityStudents)
  if (!localStorage.getItem(KEYS.COMPANIES)) setData(KEYS.COMPANIES, mockUniversityCompanies)
  if (!localStorage.getItem(KEYS.INTERNSHIPS)) setData(KEYS.INTERNSHIPS, mockUniversityInternships)
  if (!localStorage.getItem(KEYS.AGREEMENTS)) setData(KEYS.AGREEMENTS, mockUniversityAgreements)
  if (!localStorage.getItem(KEYS.VALIDATIONS)) setData(KEYS.VALIDATIONS, mockUniversityValidations)
  if (!localStorage.getItem(KEYS.AGREEMENT_QUEUE)) setData(KEYS.AGREEMENT_QUEUE, mockUniversityAgreementQueue)
  if (!localStorage.getItem(KEYS.SETTINGS)) setData(KEYS.SETTINGS, mockUniversitySettings)
  if (!localStorage.getItem(KEYS.TOP_COMPANIES)) setData(KEYS.TOP_COMPANIES, mockUniversityTopCompanies)
}

export const getUniversityAdmin = () => {
  initializeUniversityStorage()
  return getData(KEYS.ADMIN, [mockUniversityAdmin])[0]
}

export const getCurrentUniversityAdmin = () => {
  initializeUniversityStorage()
  return getData(KEYS.CURRENT_ADMIN, null)
}

export const setCurrentUniversityAdmin = (admin) => setData(KEYS.CURRENT_ADMIN, admin)

export const updateUniversityAdmin = (updatedAdmin) => {
  initializeUniversityStorage()

  const currentAdmin = getData(KEYS.CURRENT_ADMIN, null)
  const admins = getData(KEYS.ADMIN, [mockUniversityAdmin])

  const mergedCurrentAdmin = {
    ...(currentAdmin || admins[0] || mockUniversityAdmin),
    ...updatedAdmin,
  }

  const updatedAdmins =
    Array.isArray(admins) && admins.length > 0
      ? admins.map((admin, index) =>
          index === 0 ? { ...admin, ...updatedAdmin } : admin,
        )
      : [{ ...mockUniversityAdmin, ...updatedAdmin }]

  setData(KEYS.CURRENT_ADMIN, mergedCurrentAdmin)
  setData(KEYS.ADMIN, updatedAdmins)
}

export const logoutUniversity = () => localStorage.removeItem(KEYS.CURRENT_ADMIN)

export const getUniversityDashboard = () => getData(KEYS.DASHBOARD, mockUniversityDashboard)
export const getUniversityStudents = () => getData(KEYS.STUDENTS, mockUniversityStudents)
export const getUniversityCompanies = () => getData(KEYS.COMPANIES, mockUniversityCompanies)
export const getUniversityInternships = () => getData(KEYS.INTERNSHIPS, mockUniversityInternships)
export const getUniversityAgreements = () => getData(KEYS.AGREEMENTS, mockUniversityAgreements)
export const getUniversityValidations = () => getData(KEYS.VALIDATIONS, mockUniversityValidations)
export const getUniversityAgreementQueue = () => getData(KEYS.AGREEMENT_QUEUE, mockUniversityAgreementQueue)
export const getUniversitySettings = () => getData(KEYS.SETTINGS, mockUniversitySettings)
export const getUniversityTopCompanies = () => getData(KEYS.TOP_COMPANIES, mockUniversityTopCompanies)

export const setUniversityValidations = (value) => setData(KEYS.VALIDATIONS, value)
export const setUniversityAgreementQueue = (value) => setData(KEYS.AGREEMENT_QUEUE, value)
export const setUniversitySettings = (value) => setData(KEYS.SETTINGS, value)

export const validateUniversityRequest = (id) => {
  const current = getUniversityValidations()
  const updated = current.filter((item) => item.id !== id)
  setUniversityValidations(updated)
  return updated
}

export const rejectUniversityRequest = (id) => {
  const current = getUniversityValidations()
  const updated = current.filter((item) => item.id !== id)
  setUniversityValidations(updated)
  return updated
}

export const approveAgreementQueueItem = (id) => {
  const queue = getUniversityAgreementQueue()
  const updated = queue.map((item) =>
    item.id === id ? { ...item, approved: true } : item,
  )
  setUniversityAgreementQueue(updated)
  return updated
}