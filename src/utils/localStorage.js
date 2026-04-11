export const STORAGE_KEYS = {
  STUDENTS: 'stagio_students',
  CURRENT_STUDENT: 'stagio_current_student',
  CVS: 'stagio_student_cvs',

  COMPANIES: 'stagio_companies',
  CURRENT_COMPANY: 'stagio_current_company',
  COMPANY_OFFERS: 'stagio_company_offers',
  COMPANY_APPLICATIONS: 'stagio_company_applications',
  COMPANY_CANDIDATES: 'stagio_company_candidates',
  COMPANY_MESSAGES: 'stagio_company_messages',
  COMPANY_NOTIFICATIONS: 'stagio_company_notifications',
}

export const getStorageData = (key, fallback = []) => {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : fallback
}

export const setStorageData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}