import { STORAGE_KEYS, getStorageData, setStorageData } from './localStorage'
import { createStudentModel } from '../models/studentModel'
import { createStudentCvDraft } from './cvGenerator'

export const STUDENT_UPDATED_EVENT = 'stagio-student-updated'

export const emitStudentUpdated = () => {
  window.dispatchEvent(new CustomEvent(STUDENT_UPDATED_EVENT))
}

export const getAllStudents = () => {
  return getStorageData(STORAGE_KEYS.STUDENTS, [])
}

export const getCurrentStudent = () => {
  const currentStudent = getStorageData(STORAGE_KEYS.CURRENT_STUDENT, null)
  if (!currentStudent) return null

  const students = getAllStudents()
  const latestStudent = students.find((student) => student.id === currentStudent.id)

  if (!latestStudent) {
    return currentStudent
  }

  const mergedStudent = {
    ...currentStudent,
    ...latestStudent,
  }

  setStorageData(STORAGE_KEYS.CURRENT_STUDENT, mergedStudent)
  return mergedStudent
}

export const updateCurrentStudent = (updatedStudent) => {
  if (!updatedStudent?.id) return

  const students = getAllStudents()
  const exists = students.some((student) => student.id === updatedStudent.id)

  const updatedStudents = exists
    ? students.map((student) =>
        student.id === updatedStudent.id ? { ...student, ...updatedStudent } : student,
      )
    : [...students, updatedStudent]

  setStorageData(STORAGE_KEYS.STUDENTS, updatedStudents)
  setStorageData(STORAGE_KEYS.CURRENT_STUDENT, updatedStudent)
  emitStudentUpdated()
}

export const loginStudent = ({ email, password }) => {
  const students = getAllStudents()

  const foundStudent = students.find(
    (student) =>
      student.email.toLowerCase() === email.toLowerCase() &&
      student.password === password,
  )

  if (!foundStudent) {
    return {
      success: false,
      message: 'Invalid email or password',
    }
  }

  setStorageData(STORAGE_KEYS.CURRENT_STUDENT, foundStudent)
  emitStudentUpdated()

  return {
    success: true,
    student: foundStudent,
  }
}

export const registerStudent = (studentData) => {
  const students = getAllStudents()

  const existingStudent = students.find(
    (student) => student.email.toLowerCase() === studentData.email.toLowerCase(),
  )

  if (existingStudent) {
    return {
      success: false,
      message: 'This email is already registered',
    }
  }

  const newStudent = createStudentModel({
    ...studentData,
    id: `stu-${Date.now()}`,
    fullName: `${studentData.firstName} ${studentData.lastName}`,
    cvFileName: `${studentData.firstName}_${studentData.lastName}_CV.pdf`,
  })

  const updatedStudents = [...students, newStudent]
  setStorageData(STORAGE_KEYS.STUDENTS, updatedStudents)
  setStorageData(STORAGE_KEYS.CURRENT_STUDENT, newStudent)

  const existingCVs = getStorageData(STORAGE_KEYS.CVS, [])
  const newCV = createStudentCvDraft(newStudent)
  setStorageData(STORAGE_KEYS.CVS, [...existingCVs, newCV])

  emitStudentUpdated()

  return {
    success: true,
    student: newStudent,
  }
}

export const logoutStudent = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT)
  emitStudentUpdated()
}