import "../../styles/student-login.css"
import logo from "../../assets/logo.png"
import { FaBuilding, FaRegEye, FaRegEyeSlash, FaGoogle } from 'react-icons/fa'
import { RiLockPasswordLine } from 'react-icons/ri'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginCompany } from '../../utils/companyAuth'
import { initializeCompanyStorage } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'

function CompanyLoginPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [generalError, setGeneralError] = useState('')

  useEffect(() => {
    initializeCompanyStorage()
  }, [])

  const translations = {
    EN: {
      title: 'Sign In',
      subtitle: 'sign in to your company account',
      emailLabel: 'Company Email',
      emailPlaceholder: 'contact@innovatech.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '**********',
      hidePassword: 'Hide password',
      showPassword: 'Show password',
      rememberMe: 'Remember me',
      forgotPassword: 'Forget password?',
      signIn: 'Sign In',
      or: 'or',
      continueGoogle: 'Continue with Google',
      noAccount: 'Don’t have an account?',
      signup: 'Sign-up',
      demoAccount: 'Demo account:',
      emailRequired: 'Company email is required',
      invalidEmail: 'Please enter a valid company email address',
      passwordRequired: 'Password is required',
      invalidCredentials: 'Invalid company email or password',
      accountNotFound: 'Account not found',
      wrongPassword: 'Incorrect password',
      loginFailed: 'Login failed. Please try again.',
    },
    FR: {
      title: 'Connexion',
      subtitle: 'connectez-vous à votre compte entreprise',
      emailLabel: "Email de l'entreprise",
      emailPlaceholder: 'contact@innovatech.com',
      passwordLabel: 'Mot de passe',
      passwordPlaceholder: '**********',
      hidePassword: 'Masquer le mot de passe',
      showPassword: 'Afficher le mot de passe',
      rememberMe: 'Se souvenir de moi',
      forgotPassword: 'Mot de passe oublié ?',
      signIn: 'Connexion',
      or: 'ou',
      continueGoogle: 'Continuer avec Google',
      noAccount: 'Vous n’avez pas de compte ?',
      signup: 'S’inscrire',
      demoAccount: 'Compte de démonstration :',
      emailRequired: "L'email de l'entreprise est requis",
      invalidEmail: "Veuillez entrer une adresse email d'entreprise valide",
      passwordRequired: 'Le mot de passe est requis',
      invalidCredentials: "Email d'entreprise ou mot de passe incorrect",
      accountNotFound: 'Compte introuvable',
      wrongPassword: 'Mot de passe incorrect',
      loginFailed: 'La connexion a échoué. Veuillez réessayer.',
    },
    AR: {
      title: 'تسجيل الدخول',
      subtitle: 'سجّل الدخول إلى حساب الشركة الخاص بك',
      emailLabel: 'بريد الشركة الإلكتروني',
      emailPlaceholder: 'contact@innovatech.com',
      passwordLabel: 'كلمة المرور',
      passwordPlaceholder: '**********',
      hidePassword: 'إخفاء كلمة المرور',
      showPassword: 'إظهار كلمة المرور',
      rememberMe: 'تذكرني',
      forgotPassword: 'نسيت كلمة المرور؟',
      signIn: 'تسجيل الدخول',
      or: 'أو',
      continueGoogle: 'المتابعة باستخدام Google',
      noAccount: 'ليس لديك حساب؟',
      signup: 'إنشاء حساب',
      demoAccount: 'حساب تجريبي:',
      emailRequired: 'بريد الشركة الإلكتروني مطلوب',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح للشركة',
      passwordRequired: 'كلمة المرور مطلوبة',
      invalidCredentials: 'بريد الشركة الإلكتروني أو كلمة المرور غير صحيحة',
      accountNotFound: 'الحساب غير موجود',
      wrongPassword: 'كلمة المرور غير صحيحة',
      loginFailed: 'فشل تسجيل الدخول، يرجى المحاولة مرة أخرى',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const isValidEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  }

  const getTranslatedErrorMessage = (message) => {
    if (!message) return t.loginFailed

    const normalizedMessage = message.toLowerCase()

    if (
      normalizedMessage.includes('invalid email or password') ||
      normalizedMessage.includes('invalid company email or password') ||
      normalizedMessage.includes('invalid credentials')
    ) {
      return t.invalidCredentials
    }

    if (
      normalizedMessage.includes('account not found') ||
      normalizedMessage.includes('user not found') ||
      normalizedMessage.includes('email not found')
    ) {
      return t.accountNotFound
    }

    if (
      normalizedMessage.includes('incorrect password') ||
      normalizedMessage.includes('wrong password')
    ) {
      return t.wrongPassword
    }

    return t.loginFailed
  }

  const handleLogin = () => {
    let hasError = false
    setGeneralError('')

    if (!email.trim()) {
      setEmailError(t.emailRequired)
      hasError = true
    } else if (!isValidEmail(email.trim())) {
      setEmailError(t.invalidEmail)
      hasError = true
    } else {
      setEmailError('')
    }

    if (!password.trim()) {
      setPasswordError(t.passwordRequired)
      hasError = true
    } else {
      setPasswordError('')
    }

    if (hasError) return

    const result = loginCompany({
      email: email.trim(),
      password: password.trim(),
    })

    if (!result.success) {
      setGeneralError(getTranslatedErrorMessage(result.message))
      return
    }

    navigate('/company/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <img src={logo} alt="logo" className="login-logo" />

        <h1>{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>

        <form
          className="login-form"
          onSubmit={(e) => {
            e.preventDefault()
            handleLogin()
          }}
        >
          <label>{t.emailLabel}</label>
          <div className={`input-box ${emailError ? 'input-error' : ''}`}>
            <span className="icon">
              <FaBuilding />
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (emailError) setEmailError('')
                if (generalError) setGeneralError('')
              }}
              placeholder={t.emailPlaceholder}
            />
          </div>
          {emailError && <p className="error-text">{emailError}</p>}

          <label>{t.passwordLabel}</label>
          <div className={`input-box ${passwordError ? 'input-error' : ''}`}>
            <span className="icon">
              <RiLockPasswordLine />
            </span>

            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (passwordError) setPasswordError('')
                if (generalError) setGeneralError('')
              }}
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
          {passwordError && <p className="error-text">{passwordError}</p>}
          {generalError && <p className="error-text">{generalError}</p>}

          <div className="options">
            <label className="remember-label">
              <input type="checkbox" />
              <span>{t.rememberMe}</span>
            </label>
            <a href="#">{t.forgotPassword}</a>
          </div>

          <button type="submit" className="login-btn">
            {t.signIn}
          </button>

          <div className="divider">
            <span></span> {t.or} <span></span>
          </div>

          <button type="button" className="google-btn">
            <FaGoogle className="google-icon google-colored" />
            {t.continueGoogle}
          </button>

          <p className="signup-text">
            {t.noAccount} <Link to="/company-signup">{t.signup}</Link>
          </p>

          <p className="signup-text" style={{ marginTop: 10 }}>
            {t.demoAccount} <strong>contact@innovatech.com</strong> / <strong>123456</strong>
          </p>
        </form>
      </div>
    </div>
  )
}

export default CompanyLoginPage