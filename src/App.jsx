import './App.css'
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import RoleSelectionPage from './pages/RoleSelectionPage'
import StudentLoginPage from './pages/StudentLoginPage'
import StudentSignupPage from './pages/StudentSignupPage'

import StudentDashboardPage from './pages/student/StudentDashboardPage'
import StudentInternshipsPage from './pages/student/StudentInternshipsPage'
import StudentApplicationsPage from './pages/student/StudentApplicationsPage'
import StudentMessagesPage from './pages/student/StudentMessagesPage'
import StudentSavedPage from './pages/student/StudentSavedPage'
import StudentProfilePage from './pages/student/StudentProfilePage'
import StudentHelpPage from './pages/student/StudentHelpPage'
import StudentCVFormPage from './pages/student/StudentCVFormPage'
import StudentCVPreviewPage from './pages/student/StudentCVPreviewPage'
import StudentInternshipDetailsPage from './pages/student/StudentInternshipDetailsPage'


import CompanyLoginPage from './pages/company/CompanyLoginPage'
import CompanySignupPage from './pages/company/CompanySignupPage'
import CompanyDashboardPage from './pages/company/CompanyDashboardPage'
import CompanyOffersPage from './pages/company/CompanyOffersPage'
import CompanyOfferCreatePage from './pages/company/CompanyOfferCreatePage'
import CompanyOfferDetailsPage from './pages/company/CompanyOfferDetailsPage'
import CompanyCandidatesPage from './pages/company/CompanyCandidatesPage'
import CompanyMessagesPage from './pages/company/CompanyMessagesPage'
import CompanyProfileAccountPage from './pages/company/CompanyProfileAccountPage'
import CompanyProfileCompanyPage from './pages/company/CompanyProfileCompanyPage'
import CompanyProfileNotificationsPage from './pages/company/CompanyProfileNotificationsPage'
import CompanyHelpPage from './pages/company/CompanyHelpPage'
import CompanyAgreementView from './pages/company/CompanyAgreementView'

import UniversityLoginPage from './pages/university/UniversityLoginPage'
import UniversityDashboardPage from './pages/university/UniversityDashboardPage'
import UniversityStudentsPage from './pages/university/UniversityStudentsPage'
import UniversityCompaniesPage from './pages/university/UniversityCompaniesPage'
import UniversityInternshipsPage from './pages/university/UniversityInternshipsPage'
import UniversityInternshipDetailsPage from './pages/university/UniversityInternshipDetailsPage'
import UniversityAgreementsPage from './pages/university/UniversityAgreementsPage'
import UniversitySettingsPage from './pages/university/UniversitySettingsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/choose-role" element={<RoleSelectionPage />} />
      <Route path="/student-login" element={<StudentLoginPage />} />
      <Route path="/student-signup" element={<StudentSignupPage />} />

      <Route path="/student/dashboard" element={<StudentDashboardPage />} />
      <Route path="/student/internships" element={<StudentInternshipsPage />} />
      <Route path="/student/applications" element={<StudentApplicationsPage />} />
      <Route path="/student/messages" element={<StudentMessagesPage />} />
      <Route path="/student/saved" element={<StudentSavedPage />} />
      <Route path="/student/profile" element={<StudentProfilePage />} />
      <Route path="/student/help" element={<StudentHelpPage />} />
      <Route path="/student/cv-form" element={<StudentCVFormPage />} />
      <Route path="/student/cv-preview" element={<StudentCVPreviewPage />} />
      <Route path="/student/internships/:id" element={<StudentInternshipDetailsPage />} />

      <Route path="/company-login" element={<CompanyLoginPage />} />
      <Route path="/company-signup" element={<CompanySignupPage />} />
      <Route path="/company/dashboard" element={<CompanyDashboardPage />} />
      <Route path="/company/offers" element={<CompanyOffersPage />} />
      <Route path="/company/offers/new" element={<CompanyOfferCreatePage />} />
      <Route path="/company/offers/:id" element={<CompanyOfferDetailsPage />} />
      <Route path="/company/offers/:id/edit" element={<CompanyOfferCreatePage />} />
      <Route path="/company/candidates" element={<CompanyCandidatesPage />} />
      <Route path="/company/messages" element={<CompanyMessagesPage />} />
      <Route path="/company/profile/account" element={<CompanyProfileAccountPage />} />
      <Route path="/company/profile/company" element={<CompanyProfileCompanyPage />} />
      <Route path="/company/profile/notifications" element={<CompanyProfileNotificationsPage />} />
      <Route path="/company/help" element={<CompanyHelpPage />} />
      <Route path="/company/agreement-view" element={<CompanyAgreementView />} />

      <Route path="/university-login" element={<UniversityLoginPage />} />
      <Route path="/university/dashboard" element={<UniversityDashboardPage />} />
      <Route path="/university/students" element={<UniversityStudentsPage />} />
      <Route path="/university/companies" element={<UniversityCompaniesPage />} />
      <Route path="/university/internships" element={<UniversityInternshipsPage />} />
      <Route path="/university/internships/:id" element={<UniversityInternshipDetailsPage />} />
      <Route path="/university/agreements" element={<UniversityAgreementsPage />} />
      <Route path="/university/settings" element={<UniversitySettingsPage />} />
    
    </Routes>
  )
}

export default App