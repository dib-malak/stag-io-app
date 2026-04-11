import { useEffect, useState } from 'react'
import { FiMail, FiLock } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { loginUniversity } from '../../utils/universityAuth'
import { initializeUniversityStorage } from '../../utils/universityStorage'
import '../../styles/university-login.css'
import { useLanguage } from '../../useLanguage'

function UniversityLoginPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    initializeUniversityStorage()
  }, [])

  const translations = {
    EN: {
      title: 'University Portal',
      subtitle: 'Sign in to your internship office dashboard',
      email: 'Email',
      password: 'Password',
      signIn: 'Sign In',
      demo: 'Demo',
      emailPlaceholder: 'admin@univ-tech.dz',
      passwordPlaceholder: '123456',
      errors: {
        'Invalid credentials': 'Invalid credentials',
        'User not found': 'User not found',
      },
    },
    FR: {
      title: 'Portail Universitaire',
      subtitle: "Connectez-vous à votre tableau de bord du bureau des stages",
      email: 'Email',
      password: 'Mot de passe',
      signIn: 'Se connecter',
      demo: 'Démo',
      emailPlaceholder: 'admin@univ-tech.dz',
      passwordPlaceholder: '123456',
      errors: {
        'Invalid credentials': 'Identifiants invalides',
        'User not found': "Utilisateur non trouvé",
      },
    },
    AR: {
      title: 'بوابة الجامعة',
      subtitle: 'تسجيل الدخول إلى لوحة مكتب التربصات',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      signIn: 'تسجيل الدخول',
      demo: 'تجربة',
      emailPlaceholder: 'admin@univ-tech.dz',
      passwordPlaceholder: '123456',
      errors: {
        'Invalid credentials': 'بيانات الدخول غير صحيحة',
        'User not found': 'المستخدم غير موجود',
      },
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const getTranslatedError = (msg) => {
    return t.errors[msg] || msg
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    const result = loginUniversity({ email, password })
    if (!result.success) {
      setError(result.message)
      return
    }

    navigate('/university/dashboard')
  }

  return (
    <div className="university-login-page">
      <div className="university-login-card">
        <img src={logo} alt="Stag.io" className="university-login-logo" />

        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>

        <form onSubmit={handleLogin}>
          <label>{t.email}</label>
          <div className="university-login-input">
            <FiMail />
            <input
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>{t.password}</label>
          <div className="university-login-input">
            <FiLock />
            <input
              type="password"
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? (
            <p className="university-login-error">
              {getTranslatedError(error)}
            </p>
          ) : null}

          <button type="submit" className="university-login-btn">
            {t.signIn}
          </button>

          <div className="university-login-demo">
            {t.demo}: <strong>admin@univ-tech.dz</strong> / <strong>123456</strong>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UniversityLoginPage