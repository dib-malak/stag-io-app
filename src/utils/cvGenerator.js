export const createStudentCvDraft = (student) => {
  return {
    id: `cv-${student.id}`,
    studentId: student.id,
    fullName: student.fullName,
    email: student.email,
    phone: student.phone || '',
    city: student.city || '',
    university: student.university || '',
    specialty: student.specialty || '',
    level: student.level || '',
    about: student.about || '',
    skills: student.skills || [],
    github: student.github || '',
    linkedin: student.linkedin || '',
    portfolio: student.portfolio || '',
    avatar: student.avatar || '',
    fileName: student.cvFileName || `${student.fullName.replace(/\s+/g, '_')}_CV.pdf`,
    updatedAt: new Date().toISOString(),
  }
}