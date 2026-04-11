import '../../styles/student-login.css'
import logo from '../../assets/logo.png'
import {
  FaBuilding,
  FaRegEnvelope,
  FaRegEye,
  FaRegEyeSlash,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import { RiLockPasswordLine } from 'react-icons/ri'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerCompany } from '../../utils/companyAuth'
import { useLanguage } from '../../useLanguage'

function CompanySignupPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [form, setForm] = useState({
    companyName: '',
    location: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})
  const [generalError, setGeneralError] = useState('')

  const translations = {
    EN: {
      title: 'Sign Up',
      subtitle: 'Create your company account',
      companyName: 'Company Name',
      location: 'Location',
      email: 'Company Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      companyNamePlaceholder: 'Innovatech',
      locationPlaceholder: 'Constantine, Algeria',
      emailPlaceholder: 'contact@innovatech.com',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'Create Account',
      alreadyHaveAccount: 'Already have an account?',
      signIn: 'Sign In',
      showPassword: 'Show password',
      hidePassword: 'Hide password',

      companyNameRequired: 'Company name is required',
      locationRequired: 'Location is required',
      emailRequired: 'Company email is required',
      invalidEmail: 'Please enter a valid company email address',
      passwordRequired: 'Password is required',
      passwordMinLength: 'Password must be at least 8 characters',
      confirmPasswordRequired: 'Please confirm your password',
      passwordsNotMatch: 'Passwords do not match',
    },

    FR: {
      title: 'Inscription',
      subtitle: 'Créez votre compte entreprise',
      companyName: "Nom de l'entreprise",
      location: 'Localisation',
      email: "Email de l'entreprise",
      password: 'Mot de passe',
      confirmPassword: 'Confirmer le mot de passe',
      companyNamePlaceholder: 'Innovatech',
      locationPlaceholder: 'Constantine, Algérie',
      emailPlaceholder: 'contact@innovatech.com',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'Créer un compte',
      alreadyHaveAccount: 'Vous avez déjà un compte ?',
      signIn: 'Connexion',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',

      companyNameRequired: "Le nom de l'entreprise est requis",
      locationRequired: 'La localisation est requise',
      emailRequired: "L'email de l'entreprise est requis",
      invalidEmail: 'Veuillez entrer une adresse email valide',
      passwordRequired: 'Le mot de passe est requis',
      passwordMinLength: 'Le mot de passe doit contenir au moins 8 caractères',
      confirmPasswordRequired: 'Veuillez confirmer votre mot de passe',
      passwordsNotMatch: 'Les mots de passe ne correspondent pas',
    },

    AR: {
      title: 'إنشاء حساب',
      subtitle: 'أنشئ حساب الشركة الخاص بك',
      companyName: 'اسم الشركة',
      location: 'الموقع',
      email: 'بريد الشركة',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      companyNamePlaceholder: 'Innovatech',
      locationPlaceholder: 'قسنطينة، الجزائر',
      emailPlaceholder: 'contact@innovatech.com',
      passwordPlaceholder: '**********',
      confirmPasswordPlaceholder: '**********',
      createAccount: 'إنشاء الحساب',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      signIn: 'تسجيل الدخول',
      showPassword: 'إظهار كلمة المرور',
      hidePassword: 'إخفاء كلمة المرور',

      companyNameRequired: 'اسم الشركة مطلوب',
      locationRequired: 'الموقع مطلوب',
      emailRequired: 'بريد الشركة مطلوب',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح',
      passwordRequired: 'كلمة المرور مطلوبة',
      passwordMinLength: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل',
      confirmPasswordRequired: 'يرجى تأكيد كلمة المرور',
      passwordsNotMatch: 'كلمتا المرور غير متطابقتين',
    },
  }

  const t = translations[selectedLanguage] || translations.EN
  const isArabic = selectedLanguage === 'AR'

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setGeneralError('')
  }

  const validateForm = () => {
    const newErrors = {}

    if (!form.companyName.trim()) {
      newErrors.companyName = t.companyNameRequired
    }

    if (!form.location.trim()) {
      newErrors.location = t.locationRequired
    }

    if (!form.email.trim()) {
      newErrors.email = t.emailRequired
    } else if (!isValidEmail(form.email)) {
      newErrors.email = t.invalidEmail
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

    const result = registerCompany({
      companyName: form.companyName,
      location: form.location,
      email: form.email,
      password: form.password,
      recruiterName: 'Company Recruiter',
    })

    if (!result.success) {
      setGeneralError(result.message)
      return
    }

    navigate('/company/dashboard')
  }

  return (
    <div
      className={`login-page ${isArabic ? 'rtl' : ''}`}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="login-card">
        <img src={logo} alt="logo" className="login-logo" />

        <h1>{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>

        <form
          className="login-form"
          onSubmit={(e) => {
            e.preventDefault()
            handleSignup()
          }}
        >
          <label>{t.companyName}</label>
          <div className={`input-box ${errors.companyName ? 'input-error' : ''}`}>
            <span className="icon">
              <FaBuilding />
            </span>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              placeholder={t.companyNamePlaceholder}
            />
          </div>
          {errors.companyName && <p className="error-text">{errors.companyName}</p>}

          <label>{t.location}</label>
          <div className={`input-box ${errors.location ? 'input-error' : ''}`}>
            <span className="icon">
              <FaMapMarkerAlt />
            </span>
            <input
              type="text"
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder={t.locationPlaceholder}
            />
          </div>
          {errors.location && <p className="error-text">{errors.location}</p>}

          <label>{t.email}</label>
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

          <label>{t.confirmPassword}</label>
          <div className={`input-box ${errors.confirmPassword ? 'input-error' : ''}`}>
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
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? t.hidePassword : t.showPassword}
            >
              {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="error-text">{errors.confirmPassword}</p>
          )}

          {generalError && <p className="error-text">{generalError}</p>}

          <button type="submit" className="login-btn">
            {t.createAccount}
          </button>

          <p className="signup-text">
            {t.alreadyHaveAccount} <Link to="/company-login">{t.signIn}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default CompanySignupPage