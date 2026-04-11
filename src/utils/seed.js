import { mockStudents } from '../data/mockStudents'
import { STORAGE_KEYS, getStorageData, setStorageData } from './localStorage'

export const seedStudentsIfNeeded = () => {
  const students = getStorageData(STORAGE_KEYS.STUDENTS, [])

  if (!students.length) {
    setStorageData(STORAGE_KEYS.STUDENTS, mockStudents)
  }
}