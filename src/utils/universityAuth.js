import {
  getUniversityAdmin,
  initializeUniversityStorage,
  setCurrentUniversityAdmin,
  logoutUniversity,
} from './universityStorage'

export const loginUniversity = ({ email, password }) => {
  initializeUniversityStorage()
  const admin = getUniversityAdmin()

  if (
    admin.email.toLowerCase() !== email.toLowerCase() ||
    admin.password !== password
  ) {
    return {
      success: false,
      message: 'Invalid email or password',
    }
  }

  setCurrentUniversityAdmin(admin)
  return {
    success: true,
    admin,
  }
}

export const logoutUniversityAdmin = () => {
  logoutUniversity()
}