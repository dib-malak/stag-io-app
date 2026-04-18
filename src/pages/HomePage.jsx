import { useEffect, useMemo, useRef, useState } from 'react'
import '../App.css'
import { Link } from 'react-router-dom'
import {
  FaBuilding,
  FaUserGraduate,
  FaUniversity,
  FaBell,
  FaHeadset,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaGlobe,
  FaMoon,
  FaSun,
  FaTimes,
  FaSearch,
  FaRobot,
} from 'react-icons/fa'
import { BsStars } from 'react-icons/bs'

import logo from '../assets/logo.png'
import heroStudents from '../assets/hero-students.png'
import questionImage from '../assets/question.png'
import successCheck from '../assets/success-check.png'
import presenter from '../assets/presenter.png'
import howItWorksImage from '../assets/how-it-works.png'
import universitiesImage from '../assets/universities.png'

import condorLogo from '../assets/condor.png'
import djezzyLogo from '../assets/djezzy.png'
import yassirLogo from '../assets/yassir.png'
import ooredooLogo from '../assets/ooredoo.png'
import algeriePosteLogo from '../assets/algerie-poste.png'
import algerieTelecomLogo from '../assets/algerie-telecom.png'
import { useLanguage } from '../useLanguage'
import { useTheme } from '../useTheme'
function HomePage() {
  const { selectedLanguage, setSelectedLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  console.log('selectedLanguage:', selectedLanguage)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false)
  const [subscribeEmail, setSubscribeEmail] = useState('')
  const [subscribeMessage, setSubscribeMessage] = useState('')
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [commentForm, setCommentForm] = useState({
    name: '',
    role: '',
    rating: 5,
    comment: '',
  })

  const langDropdownRef = useRef(null)
  const commentModalRef = useRef(null)

  const translations = {
    EN: {
      navFeatures: 'Features',
      navHow: 'How it works',
      navCompanies: 'Companies',
      navUniversities: 'Universities',
      login: 'Login/SignUp',
      heroTitle1: 'The Smart Way to Find',
      heroTitle2: 'Internships',
      heroTitle3: 'Faster',
      heroTitle4: 'in Algeria.',
      heroText:
        'Stag.io connects students, companies, and universities in one powerful platform — making internship search simple, fast, and transparent.',
      companyHire: 'Companies: Hire',
      internApply: 'Intern: Apply',
      stat1: '1,200+ Active Students',
      stat2: '300+ Verified Companies',
      stat3: '2,200+ Internships Posted',
      problemTitle: 'The problem',
      problemText: 'Internship Management is time-consuming and outdated?',
      solutionTitle: 'The solution',
      solutionText:
        'How Stag.io brings Students, Companies, and Universities together in a smart internship Platform.',
      exploreTitle1: 'Explore',
      exploreTitle2: 'opportunities',
      exploreTitle3: 'from',
      exploreTitle4: 'top companies',
      exploreTitle5: 'in Algeria!',
      exploreText:
        'Access thousands of internship opportunities offered by top companies in Algeria through Stag.io.',
      browseBtn: 'Browse your Internship Now!',
      whyTitle1: 'Why Choose',
      whyTitle2: 'Stag.io',
      whyText:
        'Discover the key benefits of using Stag.io for your internship search',
      universityTitle: 'For Universities',
      universityText: 'Track your students’ internship progress in real-time',
      learnMore: 'Learn more',
      testimonialsTitle: 'What Our Users Say',
      testimonialsText:
        'Feedback from students, Professors, and Employers in Algeria',
      addComment: 'Click to add your comment',
      footerText: 'The #1 internship Platform in Algeria',
      quickLinks: 'Quick links',
      company: 'Company',
      resources: 'Resources',
      stayUpdated: 'Stay Updated',
      subscribePlaceholder: 'Enter your Email',
      subscribeBtn: 'Subscribe',
      modalTitle: 'Share your feedback',
      modalText: 'Tell us about your experience with Stag.io.',
      fullName: 'Full name',
      role: 'Role',
      rating: 'Rating',
      yourComment: 'Your comment',
      cancel: 'Cancel',
      submitComment: 'Submit Comment',
      namePlaceholder: 'Enter your name',
      rolePlaceholder: 'Student / Employer / Professor',
      commentPlaceholder: 'Write your comment here...',
    },
    FR: {
      navFeatures: 'Fonctionnalités',
      navHow: 'Comment ça marche',
      navCompanies: 'Entreprises',
      navUniversities: 'Universités',
      login: 'Connexion/Inscription',
      heroTitle1: 'La meilleure façon de trouver',
      heroTitle2: 'des stages',
      heroTitle3: 'plus rapidement',
      heroTitle4: 'en Algérie.',
      heroText:
        'Stag.io connecte les étudiants, les entreprises et les universités sur une seule plateforme puissante — pour rendre la recherche de stage simple, rapide et transparente.',
      companyHire: 'Entreprises : Recruter',
      internApply: 'Stagiaire : Postuler',
      stat1: '1 200+ étudiants actifs',
      stat2: '300+ entreprises vérifiées',
      stat3: '2 200+ stages publiés',
      problemTitle: 'Le problème',
      problemText: 'La gestion des stages est lente et dépassée ?',
      solutionTitle: 'La solution',
      solutionText:
        'Comment Stag.io réunit les étudiants, les entreprises et les universités dans une plateforme intelligente.',
      exploreTitle1: 'Explorez',
      exploreTitle2: 'les opportunités',
      exploreTitle3: 'des',
      exploreTitle4: 'meilleures entreprises',
      exploreTitle5: 'en Algérie !',
      exploreText:
        'Accédez à des milliers d’opportunités de stage proposées par les meilleures entreprises en Algérie via Stag.io.',
      browseBtn: 'Parcourir les stages maintenant !',
      whyTitle1: 'Pourquoi choisir',
      whyTitle2: 'Stag.io',
      whyText:
        'Découvrez les principaux avantages de Stag.io pour votre recherche de stage',
      universityTitle: 'Pour les universités',
      universityText:
        'Suivez la progression des stages de vos étudiants en temps réel',
      learnMore: 'En savoir plus',
      testimonialsTitle: 'Ce que disent nos utilisateurs',
      testimonialsText:
        'Avis des étudiants, professeurs et employeurs en Algérie',
      addComment: 'Cliquez pour ajouter votre commentaire',
      footerText: 'La plateforme de stages n°1 en Algérie',
      quickLinks: 'Liens rapides',
      company: 'Entreprise',
      resources: 'Ressources',
      stayUpdated: 'Restez informé',
      subscribePlaceholder: 'Entrez votre email',
      subscribeBtn: "S'abonner",
      modalTitle: 'Partagez votre avis',
      modalText: 'Parlez-nous de votre expérience avec Stag.io.',
      fullName: 'Nom complet',
      role: 'Rôle',
      rating: 'Note',
      yourComment: 'Votre commentaire',
      cancel: 'Annuler',
      submitComment: 'Envoyer le commentaire',
      namePlaceholder: 'Entrez votre nom',
      rolePlaceholder: 'Étudiant / Employeur / Professeur',
      commentPlaceholder: 'Écrivez votre commentaire ici...',
    },
    AR: {
      navFeatures: 'المميزات',
      navHow: 'كيف يعمل',
      navCompanies: 'الشركات',
      navUniversities: 'الجامعات',
      login: 'تسجيل الدخول/إنشاء حساب',
      heroTitle1: 'الطريقة الذكية للعثور على',
      heroTitle2: 'التربصات',
      heroTitle3: 'بسرعة أكبر',
      heroTitle4: 'في الجزائر.',
      heroText:
        'تربط Stag.io بين الطلبة والشركات والجامعات في منصة قوية واحدة، مما يجعل البحث عن التربص بسيطًا وسريعًا وشفافًا.',
      companyHire: 'الشركات: توظيف',
      internApply: 'المتربص: تقديم',
      stat1: '1200+ طالب نشط',
      stat2: '300+ شركة موثقة',
      stat3: '2200+ تربص منشور',
      problemTitle: 'المشكلة',
      problemText: 'إدارة التربصات ما زالت بطيئة وقديمة؟',
      solutionTitle: 'الحل',
      solutionText:
        'كيف تجمع Stag.io بين الطلبة والشركات والجامعات في منصة ذكية للتربصات.',
      exploreTitle1: 'اكتشف',
      exploreTitle2: 'الفرص',
      exploreTitle3: 'من',
      exploreTitle4: 'أفضل الشركات',
      exploreTitle5: 'في الجزائر!',
      exploreText:
        'الوصول إلى آلاف فرص التربص التي تقدمها أفضل الشركات في الجزائر عبر Stag.io.',
      browseBtn: 'تصفح فرص التربص الآن!',
      whyTitle1: 'لماذا تختار',
      whyTitle2: 'Stag.io',
      whyText: 'اكتشف أهم فوائد استخدام Stag.io في البحث عن تربصك',
      universityTitle: 'للجامعات',
      universityText: 'تابع تقدم تربصات طلبتك في الوقت الحقيقي',
      learnMore: 'اعرف المزيد',
      testimonialsTitle: 'ماذا يقول مستخدمونا',
      testimonialsText: 'آراء الطلبة والأساتذة وأصحاب العمل في الجزائر',
      addComment: 'اضغط لإضافة تعليقك',
      footerText: 'المنصة رقم 1 للتربصات في الجزائر',
      quickLinks: 'روابط سريعة',
      company: 'الشركة',
      resources: 'الموارد',
      stayUpdated: 'ابق على اطلاع',
      subscribePlaceholder: 'أدخل بريدك الإلكتروني',
      subscribeBtn: 'اشترك',
      modalTitle: 'شاركنا رأيك',
      modalText: 'أخبرنا عن تجربتك مع Stag.io.',
      fullName: 'الاسم الكامل',
      role: 'الصفة',
      rating: 'التقييم',
      yourComment: 'تعليقك',
      cancel: 'إلغاء',
      submitComment: 'إرسال التعليق',
      namePlaceholder: 'أدخل اسمك',
      rolePlaceholder: 'طالب / صاحب عمل / أستاذ',
      commentPlaceholder: 'اكتب تعليقك هنا...',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const problemCards = [
    {
      title: 'Students',
      icon: <FaUserGraduate />,
      points: [
        'Hard to find relevant internships',
        'No centralized platform',
        'Manual CV/Application process',
      ],
    },
    {
      title: 'Companies',
      icon: <FaBuilding />,
      points: [
        'Hard to find suitable interns',
        'Too many unqualified applicants',
        'Recruitment takes too long',
      ],
    },
    {
      title: 'Universities',
      icon: <FaUniversity />,
      points: [
        'Internship follow-up is manual',
        'Administrative validation is slow',
        'No centralized statistics',
      ],
    },
  ]

  const solutionCards = [
    {
      title: 'Students',
      icon: <FaUserGraduate />,
      points: [
        'Smart internship search',
        'Automated applications',
        'Profile & CV builder',
      ],
    },
    {
      title: 'Companies',
      icon: <FaBuilding />,
      points: [
        'Post internship offers',
        'Manage applications',
        'Track internship progress',
      ],
    },
    {
      title: 'Universities',
      icon: <FaUniversity />,
      points: [
        'Validate internship requests',
        'Generate official documents',
        'Access placement statistics',
      ],
    },
  ]

 const featureCards = [
  {
    icon: <FaSearch />, // 🔍 بحث
    title: 'Effortless Search',
    text: 'Get smart internship recommendations based on your skills.',
  },
  {
    icon: <FaRobot />, // 🤖 AI
    title: 'AI Matching',
    text: 'Easily filter and apply for internships that match your profile.',
  },
  {
    icon: <FaBell />, // 🔔 تنبيهات
    title: 'Instant Alerts',
    text: 'Receive real-time notifications about new internships.',
  },
  {
    icon: <FaHeadset />, // 🎧 دعم
    title: 'Dedicated Support',
    text: 'Get assistance and guidance whenever you need it.',
  },
]

  const companyLogos = [
    { src: condorLogo, alt: 'Condor' },
    { src: djezzyLogo, alt: 'Djezzy' },
    { src: yassirLogo, alt: 'Yassir' },
    { src: ooredooLogo, alt: 'Ooredoo' },
    { src: algeriePosteLogo, alt: 'Algerie Poste' },
    { src: algerieTelecomLogo, alt: 'Algerie Telecom' },
  ]

  const benefits = [
    {
      title: 'Verified Companies',
      text: 'Connect with trusted, established companies.',
    },
    {
      title: '+100 Internships',
      text: 'Find a wide variety of internships tailored to you.',
    },
    {
      title: 'Real-World Experience',
      text: 'Gain hands-on experience in innovative industries.',
    },
    {
      title: 'Career Networking',
      text: 'Build valuable connections for your future career.',
    },
  ]

  const [testimonials, setTestimonials] = useState([
    {
      stars: 5,
      name: 'Kamel bouguerra',
      role: 'Employer',
      text: 'Stag.io allows us to track our interns internship progress in real-time. An invaluable tool for any university career service.',
      avatar:
        'https://ui-avatars.com/api/?name=Kamel+Bouguerra&background=E8EEF9&color=1A2750',
    },
    {
      stars: 5,
      name: 'Chakib rouribi',
      role: 'Student',
      text: 'Stag.io made finding my internship feel so easy. The CV builder saved me time and helped me land real opportunities.',
      avatar:
        'https://ui-avatars.com/api/?name=Chakib+Rouribi&background=E8EEF9&color=1A2750',
    },
    {
      stars: 5,
      name: 'Sarah Dib',
      role: 'Student',
      text: 'Stag.io gave me exactly what I needed: relevant opportunities, simplified tracking, and a clean platform.',
      avatar:
        'https://ui-avatars.com/api/?name=Sarah+Dib&background=E8EEF9&color=1A2750',
    },
  ])

  const languages = [
    { code: 'AR', label: 'العربية' },
    { code: 'FR', label: 'Français' },
    { code: 'EN', label: 'English' },
  ]

 

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target)
      ) {
        setIsLanguageOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isCommentModalOpen && commentModalRef.current) {
      commentModalRef.current.focus()
    }
  }, [isCommentModalOpen])

  const visibleTestimonials = useMemo(() => {
    const items = []
    for (let index = 0; index < 3; index += 1) {
      const item = testimonials[(currentTestimonial + index) % testimonials.length]
      if (item) items.push(item)
    }
    return items
  }, [currentTestimonial, testimonials])

  const handleLanguageSelect = (code) => {
  localStorage.setItem('language', code)
  setSelectedLanguage(code)
  setIsLanguageOpen(false)
}

 

  const handleSubscribe = (event) => {
    event.preventDefault()
    const email = subscribeEmail.trim()
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!email) {
      setSubscribeMessage('Please enter your email address.')
      return
    }

    if (!isValidEmail) {
      setSubscribeMessage('Please enter a valid email address.')
      return
    }

    setSubscribeMessage('Subscribed successfully. Thank you!')
    setSubscribeEmail('')
  }

  const handleCommentChange = (field, value) => {
    setCommentForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCommentSubmit = (event) => {
    event.preventDefault()

    const trimmedName = commentForm.name.trim()
    const trimmedRole = commentForm.role.trim()
    const trimmedComment = commentForm.comment.trim()

    if (!trimmedName || !trimmedRole || !trimmedComment) return

    const newComment = {
      stars: Number(commentForm.rating),
      name: trimmedName,
      role: trimmedRole,
      text: trimmedComment,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        trimmedName
      )}&background=E8EEF9&color=1A2750`,
    }

    setTestimonials((prev) => [newComment, ...prev])
    setCurrentTestimonial(0)
    setCommentForm({
      name: '',
      role: '',
      rating: 5,
      comment: '',
    })
    setIsCommentModalOpen(false)
  }

  const handlePrevTestimonials = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  const handleNextTestimonials = () => {
    setCurrentTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    )
  }

  const renderStars = (count) => '★'.repeat(count)

  return (
    <div className="app">
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="brand">
            <img src={logo} alt="Stag.io logo" />
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#features">{t.navFeatures}</a>
            <a href="#how-it-works">{t.navHow}</a>
            <a href="#companies">{t.navCompanies}</a>
            <a href="#universities">{t.navUniversities}</a>
          </nav>

          <div className="nav-actions">
            <Link to="/choose-role" className="login-btn interactive-btn">
              {t.login}
            </Link>

            <div className="lang-switcher" ref={langDropdownRef}>
              <button
                className="lang-btn interactive-btn"
                type="button"
                aria-label="Change language"
                onClick={() => setIsLanguageOpen((prev) => !prev)}
              >
                <FaGlobe />
              </button>

              {isLanguageOpen && (
                <div className="lang-menu">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      className={`lang-menu-item ${
                        selectedLanguage === language.code ? 'active' : ''
                      }`}
                      onClick={() => handleLanguageSelect(language.code)}
                    >
                      <span>{language.label}</span>
                      <span className="lang-code">{language.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="theme-btn interactive-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <h1>
                {t.heroTitle1} <span>{t.heroTitle2}</span> {t.heroTitle3}
                <br />
                {t.heroTitle4}
              </h1>

              <p>{t.heroText}</p>

              <div className="hero-buttons">
                <Link
                  to="/company-login"
                  className="primary-dark interactive-btn hero-action-btn"
                >
                  <FaBuilding />
                  <span>{t.companyHire}</span>
                </Link>

                <Link
                  to="/student-login"
                  className="primary-blue interactive-btn hero-action-btn"
                >
                  <FaUserGraduate />
                  <span>{t.internApply}</span>
                </Link>
              </div>

              <ul className="stats-list">
                <li>{t.stat1}</li>
                <li>{t.stat2}</li>
                <li>{t.stat3}</li>
              </ul>
            </div>

            <div className="hero-image-wrapper">
              <div className="hero-image-shell">
                <div className="hero-image-shape">
                  <img src={heroStudents} alt="Students using laptop" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="problem-section section-space">
          <div className="container">
            <div className="section-heading center">
              <h2>{t.problemTitle}</h2>
              <p>{t.problemText}</p>
            </div>

            <div className="problem-layout">
              <div className="problem-image-box">
                <img src={questionImage} alt="Problem question" />
              </div>

              <div className="cards-grid three-cols">
                {problemCards.map((card) => (
                  <div className="info-card soft-blue" key={card.title}>
                    <h3>
                      <span className="card-title-icon">{card.icon}</span>
                      {card.title}
                    </h3>

                    <ul>
                      {card.points.map((point) => (
                        <li key={point}>
                          <FaCheckCircle className="list-check-icon" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="solution-section section-space">
          <div className="container">
            <div className="section-heading center">
              <h2>{t.solutionTitle}</h2>
              <p>{t.solutionText}</p>
            </div>

            <div className="solution-layout">
              <div className="cards-grid three-cols">
                {solutionCards.map((card) => (
                  <div className="info-card very-soft-blue" key={card.title}>
                    <h3>
                      <span className="card-title-icon">{card.icon}</span>
                      {card.title}
                    </h3>

                    <ul>
                      {card.points.map((point) => (
                        <li key={point}>
                          <FaCheckCircle className="list-check-icon success" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="solution-image-box">
                <img src={successCheck} alt="Success check" />
              </div>
            </div>
          </div>
        </section>

        <section className="how-section section-space" id="how-it-works">
          <div className="container">
            <div className="how-image-full">
              <img src={howItWorksImage} alt="How it works" />
            </div>
          </div>
        </section>

        <section className="explore-section section-space" id="companies">
          <div className="container">
            <div className="explore-grid">
              <div className="explore-visual">
                <img
                  src={presenter}
                  alt="Presenter with board"
                  className="presenter-image"
                />

                <div className="company-board">
                  {companyLogos.map((company) => (
                    <div className="company-logo-chip" key={company.alt}>
                      <img src={company.src} alt={company.alt} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="explore-content">
                <h2>
                  {t.exploreTitle1} <span>{t.exploreTitle2}</span> {t.exploreTitle3}{' '}
                  <span>{t.exploreTitle4}</span> {t.exploreTitle5}
                </h2>

                <p>{t.exploreText}</p>

                <div className="benefits-grid">
                  {benefits.map((benefit) => (
                    <div className="benefit-card" key={benefit.title}>
                      <strong>
                        <FaCheckCircle className="benefit-icon" />
                        <span>{benefit.title}</span>
                      </strong>
                      <p>{benefit.text}</p>
                    </div>
                  ))}
                </div>

                <button className="browse-btn interactive-btn" type="button">
                  {t.browseBtn}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="why-section section-space" id="features">
          <div className="container">
            <div className="section-heading center">
              <h2>
                {t.whyTitle1} <span>{t.whyTitle2}</span>?
              </h2>
              <p>{t.whyText}</p>
            </div>

            <div className="why-grid">
              {featureCards.map((feature) => (
                <div className="feature-card" key={feature.title}>
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="universities-section section-space" id="universities">
          <div className="container">
            <div className="universities-banner">
              <div className="universities-content">
                <h2>{t.universityTitle}</h2>
                <p>{t.universityText}</p>
                <button className="learn-btn interactive-btn" type="button">
                  {t.learnMore}
                </button>
              </div>

              <div className="universities-image">
                <img src={universitiesImage} alt="Universities" />
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section section-space">
          <div className="container">
            <div className="section-heading center">
              <h2>{t.testimonialsTitle}</h2>
              <p>{t.testimonialsText}</p>
            </div>

            <div className="testimonial-row">
              <button
                className="arrow-btn interactive-btn"
                type="button"
                onClick={handlePrevTestimonials}
                aria-label="Previous testimonials"
              >
                <FaChevronLeft />
              </button>

              <div className="testimonials-grid">
                {visibleTestimonials.map((item, index) => (
                  <div className="testimonial-card" key={`${item.name}-${index}`}>
                    <div className="stars">{renderStars(item.stars)}</div>

                    <div className="testimonial-avatar">
                      <img src={item.avatar} alt={item.name} />
                    </div>

                    <h3>{item.name}</h3>
                    <span>{item.role}</span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>

              <button
                className="arrow-btn interactive-btn"
                type="button"
                onClick={handleNextTestimonials}
                aria-label="Next testimonials"
              >
                <FaChevronRight />
              </button>
            </div>

            <div className="comment-btn-wrap">
              <button
                className="comment-btn interactive-btn"
                type="button"
                onClick={() => setIsCommentModalOpen(true)}
              >
                {t.addComment}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand footer-col footer-col-with-divider">
            <img src={logo} alt="Stag.io logo" />
            <p>{t.footerText}</p>
          </div>

          <div className="footer-col">
            <h4>{t.quickLinks}</h4>
            <ul>
              <li>Browse internships</li>
              <li>For companies</li>
              <li>Support</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.company}</h4>
            <ul>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Privacy & Policy</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.resources}</h4>
            <ul>
              <li>Blog</li>
              <li>Help Center</li>
            </ul>
          </div>

          <div className="footer-col footer-col-with-divider">
            <h4>{t.stayUpdated}</h4>

            <form className="subscribe-box" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder={t.subscribePlaceholder}
                value={subscribeEmail}
                onChange={(event) => {
                  setSubscribeEmail(event.target.value)
                  if (subscribeMessage) setSubscribeMessage('')
                }}
              />
              <button className="interactive-btn" type="submit">
                {t.subscribeBtn}
              </button>
            </form>

            {subscribeMessage && (
              <p className="subscribe-message">{subscribeMessage}</p>
            )}
          </div>
        </div>
      </footer>

      {isCommentModalOpen && (
        <div
          className="comment-modal-overlay"
          onClick={() => setIsCommentModalOpen(false)}
        >
          <div
            className="comment-modal"
            ref={commentModalRef}
            tabIndex="-1"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="comment-modal-header">
              <div>
                <h3>{t.modalTitle}</h3>
                <p>{t.modalText}</p>
              </div>

              <button
                className="comment-close-btn"
                type="button"
                onClick={() => setIsCommentModalOpen(false)}
              >
                <FaTimes />
              </button>
            </div>

            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <div className="comment-form-grid">
                <div className="form-group">
                  <label htmlFor="comment-name">{t.fullName}</label>
                  <input
                    id="comment-name"
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={commentForm.name}
                    onChange={(event) =>
                      handleCommentChange('name', event.target.value)
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="comment-role">{t.role}</label>
                  <input
                    id="comment-role"
                    type="text"
                    placeholder={t.rolePlaceholder}
                    value={commentForm.role}
                    onChange={(event) =>
                      handleCommentChange('role', event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="comment-rating">{t.rating}</label>
                <select
                  id="comment-rating"
                  value={commentForm.rating}
                  onChange={(event) =>
                    handleCommentChange('rating', event.target.value)
                  }
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="comment-text">{t.yourComment}</label>
                <textarea
                  id="comment-text"
                  placeholder={t.commentPlaceholder}
                  value={commentForm.comment}
                  onChange={(event) =>
                    handleCommentChange('comment', event.target.value)
                  }
                />
              </div>

              <div className="comment-form-actions">
                <button
                  className="comment-secondary-btn interactive-btn"
                  type="button"
                  onClick={() => setIsCommentModalOpen(false)}
                >
                  {t.cancel}
                </button>

                <button className="primary-blue interactive-btn" type="submit">
                  {t.submitComment}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage