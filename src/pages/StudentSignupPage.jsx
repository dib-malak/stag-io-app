import '../styles/student-signup.css'
import logo from '../assets/logo.png'
import {
  FaRegEnvelope,
  FaRegEye,
  FaRegEyeSlash,
  FaUserGraduate,
  FaIdCard,
  FaCalendarAlt,
  FaUniversity,
  FaUser,
} from 'react-icons/fa'
import { RiLockPasswordLine } from 'react-icons/ri'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '../useLanguage'

function StudentSignupPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    university: '',
    studentId: '',
    birthDate: '',
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})

  const translations = {
    EN: {
      title: 'Sign Up',
      subtitle: 'Create your student account',
      firstName: 'First Name',
      lastName: 'Last Name',
      universityEmail: 'University Email',
      university: 'University',
      studentId: 'Student ID',
      birthDate: 'Date of Birth',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      firstNamePlaceholder: 'Enter your first name',
      lastNamePlaceholder: 'Enter your last name',
      emailPlaceholder: 'assiadib@univ-constantine2.dz',
      universityPlaceholder: 'Enter your university',
      studentIdPlaceholder: 'Enter your student ID',
      birthDatePlaceholder: 'Select your birth date',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'Create Account',
      alreadyHaveAccount: 'Already have an account?',
      signIn: 'Sign In',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      firstNameRequired: 'First name is required',
      lastNameRequired: 'Last name is required',
      emailRequired: 'University email is required',
      invalidEmail: 'Please enter a valid university email',
      universityRequired: 'University is required',
      studentIdRequired: 'Student ID is required',
      birthDateRequired: 'Date of birth is required',
      passwordRequired: 'Password is required',
      confirmPasswordRequired: 'Please confirm your password',
      passwordMinLength: 'Password must be at least 8 characters',
      passwordsNotMatch: 'Passwords do not match',
      signupSuccess: 'Account created successfully',
    },

    FR: {
      title: 'Inscription',
      subtitle: 'Créez votre compte étudiant',
      firstName: 'Prénom',
      lastName: 'Nom',
      universityEmail: 'Email universitaire',
      university: 'Université',
      studentId: "Numéro d'étudiant",
      birthDate: 'Date de naissance',
      password: 'Mot de passe',
      confirmPassword: 'Confirmer le mot de passe',
      firstNamePlaceholder: 'Entrez votre prénom',
      lastNamePlaceholder: 'Entrez votre nom',
      emailPlaceholder: 'assiadib@univ-constantine2.dz',
      universityPlaceholder: 'Entrez votre université',
      studentIdPlaceholder: "Entrez votre numéro d'étudiant",
      birthDatePlaceholder: 'Sélectionnez votre date de naissance',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'Créer un compte',
      alreadyHaveAccount: 'Vous avez déjà un compte ?',
      signIn: 'Connexion',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
      firstNameRequired: 'Le prénom est requis',
      lastNameRequired: 'Le nom est requis',
      emailRequired: "L'email universitaire est requis",
      invalidEmail: 'Veuillez entrer un email universitaire valide',
      universityRequired: "L'université est requise",
      studentIdRequired: "Le numéro d'étudiant est requis",
      birthDateRequired: 'La date de naissance est requise',
      passwordRequired: 'Le mot de passe est requis',
      confirmPasswordRequired: 'Veuillez confirmer votre mot de passe',
      passwordMinLength: 'Le mot de passe doit contenir au moins 8 caractères',
      passwordsNotMatch: 'Les mots de passe ne correspondent pas',
      signupSuccess: 'Compte créé avec succès',
    },

    AR: {
      title: 'إنشاء حساب',
      subtitle: 'أنشئ حساب الطالب الخاص بك',
      firstName: 'الاسم',
      lastName: 'اللقب',
      universityEmail: 'البريد الجامعي',
      university: 'الجامعة',
      studentId: 'رقم الطالب',
      birthDate: 'تاريخ الميلاد',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      firstNamePlaceholder: 'أدخل اسمك',
      lastNamePlaceholder: 'أدخل لقبك',
      emailPlaceholder: 'assiadib@univ-constantine2.dz',
      universityPlaceholder: 'أدخل اسم الجامعة',
      studentIdPlaceholder: 'أدخل رقم الطالب',
      birthDatePlaceholder: 'اختر تاريخ الميلاد',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'إنشاء الحساب',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      signIn: 'تسجيل الدخول',
      showPassword: 'إظهار كلمة المرور',
      hidePassword: 'إخفاء كلمة المرور',
      firstNameRequired: 'الاسم مطلوب',
      lastNameRequired: 'اللقب مطلوب',
      emailRequired: 'البريد الجامعي مطلوب',
      invalidEmail: 'يرجى إدخال بريد جامعي صالح',
      universityRequired: 'الجامعة مطلوبة',
      studentIdRequired: 'رقم الطالب مطلوب',
      birthDateRequired: 'تاريخ الميلاد مطلوب',
      passwordRequired: 'كلمة المرور مطلوبة',
      confirmPasswordRequired: 'يرجى تأكيد كلمة المرور',
      passwordMinLength: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل',
      passwordsNotMatch: 'كلمتا المرور غير متطابقتين',
      signupSuccess: 'تم إنشاء الحساب بنجاح',
    },
  }

  const t = translations[selectedLanguage] || translations.EN
  const isArabic = selectedLanguage === 'AR'

  const isValidUniversityEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!form.firstName.trim()) {
      newErrors.firstName = t.firstNameRequired
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = t.lastNameRequired
    }

    if (!form.email.trim()) {
      newErrors.email = t.emailRequired
    } else if (!isValidUniversityEmail(form.email)) {
      newErrors.email = t.invalidEmail
    }

    if (!form.university.trim()) {
      newErrors.university = t.universityRequired
    }

    if (!form.studentId.trim()) {
      newErrors.studentId = t.studentIdRequired
    }

    if (!form.birthDate) {
      newErrors.birthDate = t.birthDateRequired
    }

    if (!form.password.trim()) {
      newErrors.password = t.passwordRequired
    } else if (form.password.length < 8) {
      newErrors.password = t.passwordMinLength
    }

    if (!form.confirmPassword.trim()) {
      newErrors.confirmPassword = t.confirmPasswordRequired
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = t.passwordsNotMatch
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSignup = () => {
    if (!validateForm()) return

    const student = {
      firstName: form.firstName,
      lastName: form.lastName,
      fullName: `${form.firstName} ${form.lastName}`,
      email: form.email,
      university: form.university,
      studentId: form.studentId,
      birthDate: form.birthDate,
      password: form.password,
      role: 'student',
      cv: {
        created: false,
      },
    }

    localStorage.setItem('student', JSON.stringify(student))
    localStorage.setItem('isLoggedIn', 'true')

    alert(t.signupSuccess)
    navigate('/student/dashboard')
  }

  return (
    <div
      className={`signup-page ${isArabic ? 'rtl' : ''}`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="signup-card">
        <img src={logo} alt="logo" className="signup-logo" />

        <h1>{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>

        <form
          className="signup-form"
          onSubmit={(e) => {
            e.preventDefault()
            handleSignup()
          }}
        >
          <div className="signup-grid">
            <div>
              <label>{t.firstName}</label>
              <div className={`input-box ${errors.firstName ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaUser />
                </span>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  placeholder={t.firstNamePlaceholder}
                />
              </div>
              {errors.firstName && <p className="error-text">{errors.firstName}</p>}
            </div>

            <div>
              <label>{t.lastName}</label>
              <div className={`input-box ${errors.lastName ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaUser />
                </span>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder={t.lastNamePlaceholder}
                />
              </div>
              {errors.lastName && <p className="error-text">{errors.lastName}</p>}
            </div>

            <div>
              <label>{t.universityEmail}</label>
              <div className={`input-box ${errors.email ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaRegEnvelope />
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder={t.emailPlaceholder}
                />
              </div>
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div>
              <label>{t.university}</label>
              <div className={`input-box ${errors.university ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaUniversity />
                </span>
                <input
                  type="text"
                  value={form.university}
                  onChange={(e) => handleChange('university', e.target.value)}
                  placeholder={t.universityPlaceholder}
                />
              </div>
              {errors.university && <p className="error-text">{errors.university}</p>}
            </div>

            <div>
              <label>{t.studentId}</label>
              <div className={`input-box ${errors.studentId ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaIdCard />
                </span>
                <input
                  type="text"
                  value={form.studentId}
                  onChange={(e) => handleChange('studentId', e.target.value)}
                  placeholder={t.studentIdPlaceholder}
                />
              </div>
              {errors.studentId && <p className="error-text">{errors.studentId}</p>}
            </div>

            <div>
              <label>{t.birthDate}</label>
              <div className={`input-box ${errors.birthDate ? 'input-error' : ''}`}>
                <span className="icon">
                  <FaCalendarAlt />
                </span>
                <input
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => handleChange('birthDate', e.target.value)}
                />
              </div>
              {errors.birthDate && <p className="error-text">{errors.birthDate}</p>}
            </div>

            <div>
              <label>{t.password}</label>
              <div className={`input-box ${errors.password ? 'input-error' : ''}`}>
                <span className="icon">
                  <RiLockPasswordLine />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder={t.passwordPlaceholder}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                >
                  {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </button>
              </div>
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>

            <div>
              <label>{t.confirmPassword}</label>
              <div
                className={`input-box ${errors.confirmPassword ? 'input-error' : ''}`}
              >
                <span className="icon">
                  <RiLockPasswordLine />
                </span>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  placeholder={t.confirmPasswordPlaceholder}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? t.hidePassword : t.showPassword
                  }
                >
                  {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <button type="submit" className="signup-btn">
            <FaUserGraduate />
            <span>{t.createAccount}</span>
          </button>

          <p className="signup-text">
            {t.alreadyHaveAccount} <Link to="/student-login">{t.signIn}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default StudentSignupPage