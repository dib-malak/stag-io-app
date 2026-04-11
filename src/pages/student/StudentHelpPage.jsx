import { useMemo, useState } from 'react'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-help.css'
import { useLanguage } from '../../useLanguage'
import {
  MdSearch,
  MdDescription,
  MdManageAccounts,
  MdSettings,
  MdSecurity,
  MdFeedback,
  MdSupportAgent,
  MdKeyboardArrowRight,
  MdWavingHand,
  MdAdd,
  MdRemove,
  MdClose,
} from 'react-icons/md'

function StudentHelpPage() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Help Center',
      subtitle: 'How can we assist you today?',
      searchPlaceholder: 'Search for an article...',
      registration: 'Registration',
      registrationShort: 'Help with account creation and login',
      registration1:
        'Create your account using your academic email and complete the signup form.',
      registration2:
        'After registration, use your email and password to log in.',
      registration3:
        'If login fails, make sure your password is correct and your account already exists.',
      internships: 'Finding Internships',
      internshipsShort: 'How to search and apply for Internship',
      internships1: 'Go to the Internships page to browse available offers.',
      internships2:
        'Use search and filters to narrow results by wilaya, technology, or type.',
      internships3:
        'Click on any internship card to view details, then press Apply Now.',
      account: 'Account & Settings',
      accountShort: 'Managing your profile and Preferences',
      account1: 'Open your Profile page to update personal information.',
      account2:
        'You can upload a profile photo, update phone number, and upload your CV.',
      account3:
        'Save changes to make sure your updates appear across the platform.',
      technical: 'Technical Issues',
      technicalShort: 'Troubleshooting and technical support',
      technical1: 'Refresh the page if content does not update immediately.',
      technical2: 'Check your browser storage permissions if uploads fail.',
      technical3:
        'If the issue continues, contact support with a screenshot and clear explanation.',
      security: 'Security & Privacy',
      securityShort: 'Safeguarding your personal information',
      security1: 'Keep your login credentials private.',
      security2:
        'Do not upload sensitive documents unrelated to your internship profile.',
      security3: 'Use a strong password and log out after using shared devices.',
      feedback: 'Feedback & Suggestions',
      feedbackShort: 'Share your thoughts or improvements',
      feedback1:
        'You can send feedback to improve platform usability and features.',
      feedback2:
        'Report confusing pages, missing actions, or design issues.',
      feedback3:
        'Constructive suggestions help improve the student experience.',
      contactSupportArticle: 'Contact Support',
      contactSupportShort: 'Reach out to our support team',
      contactArticle1: 'Use the contact section below to reach support.',
      contactArticle2:
        'Describe your issue clearly and include page name and action performed.',
      contactArticle3:
        'Attach screenshots when necessary to speed up support.',
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Quick answers to the most common student questions.',
      faq1Title: 'How do I apply for an internship?',
      faq1Text:
        'Go to the Internships page, choose the opportunity that matches your skills, and click Apply Now.',
      faq2Title: 'How can I update my profile information?',
      faq2Text:
        'Open Profile from the sidebar, edit your personal and academic data, then click Save changes.',
      faq3Title: 'How do I know if my application was accepted?',
      faq3Text:
        'You can check the Applications page to track the current status of all your internship applications.',
      faq4Title: 'How can I contact a recruiter?',
      faq4Text:
        'Open the internship details page and use the available contact information when provided.',
      stillNeedHelp: 'Still need help ?',
      contactText1: 'We are here to assist you . Feel free',
      contactText2: 'to reach out to us directly.',
      contactSupport: 'Contact Support',
      getInTouch: 'Get in touch',
      modalTitle: 'Contact Support',
      email: 'Email: support@stagio.com',
      responseTime: 'Response time: within 24 hours',
      modalNote:
        'Please include screenshots and page details when reporting an issue.',
    },
    FR: {
      title: "Centre d'aide",
      subtitle: "Comment pouvons-nous vous aider aujourd'hui ?",
      searchPlaceholder: 'Rechercher un article...',
      registration: 'Inscription',
      registrationShort: "Aide pour la création de compte et la connexion",
      registration1:
        "Créez votre compte avec votre email académique et complétez le formulaire d'inscription.",
      registration2:
        'Après inscription, utilisez votre email et mot de passe pour vous connecter.',
      registration3:
        'Si la connexion échoue, vérifiez votre mot de passe et que votre compte existe déjà.',
      internships: 'Trouver des stages',
      internshipsShort: 'Comment rechercher et postuler à un stage',
      internships1:
        'Accédez à la page Stages pour parcourir les offres disponibles.',
      internships2:
        'Utilisez la recherche et les filtres pour affiner par wilaya, technologie ou type.',
      internships3:
        "Cliquez sur une offre pour voir les détails, puis appuyez sur Postuler.",
      account: 'Compte & Paramètres',
      accountShort: 'Gérer votre profil et vos préférences',
      account1:
        'Ouvrez la page Profil pour mettre à jour vos informations personnelles.',
      account2:
        'Vous pouvez téléverser une photo de profil, modifier votre numéro et ajouter votre CV.',
      account3:
        'Enregistrez les changements pour qu’ils apparaissent sur toute la plateforme.',
      technical: 'Problèmes techniques',
      technicalShort: 'Dépannage et assistance technique',
      technical1:
        'Rafraîchissez la page si le contenu ne se met pas à jour immédiatement.',
      technical2:
        'Vérifiez les autorisations de stockage de votre navigateur si les téléversements échouent.',
      technical3:
        'Si le problème persiste, contactez le support avec une capture et une explication claire.',
      security: 'Sécurité & Confidentialité',
      securityShort: 'Protection de vos informations personnelles',
      security1: 'Gardez vos identifiants privés.',
      security2:
        'Ne téléversez pas de documents sensibles sans lien avec votre profil.',
      security3:
        'Utilisez un mot de passe fort et déconnectez-vous sur les appareils partagés.',
      feedback: 'Avis & Suggestions',
      feedbackShort: 'Partagez vos idées et améliorations',
      feedback1:
        "Vous pouvez envoyer des retours pour améliorer l'ergonomie et les fonctionnalités.",
      feedback2:
        'Signalez les pages confuses, actions manquantes ou problèmes de design.',
      feedback3:
        "Les suggestions constructives améliorent l'expérience étudiante.",
      contactSupportArticle: 'Contacter le support',
      contactSupportShort: 'Joindre notre équipe de support',
      contactArticle1:
        'Utilisez la section de contact ci-dessous pour joindre le support.',
      contactArticle2:
        "Décrivez clairement le problème en incluant la page et l'action effectuée.",
      contactArticle3:
        'Ajoutez des captures si nécessaire pour accélérer le support.',
      faqTitle: 'Questions fréquentes',
      faqSubtitle: 'Réponses rapides aux questions les plus courantes.',
      faq1Title: 'Comment postuler à un stage ?',
      faq1Text:
        "Allez à la page Stages, choisissez l'opportunité adaptée et cliquez sur Postuler.",
      faq2Title: 'Comment mettre à jour mon profil ?',
      faq2Text:
        'Ouvrez Profil dans la barre latérale, modifiez vos informations puis cliquez sur Enregistrer.',
      faq3Title: 'Comment savoir si ma candidature a été acceptée ?',
      faq3Text:
        'Consultez la page Candidatures pour suivre le statut de toutes vos candidatures.',
      faq4Title: 'Comment contacter un recruteur ?',
      faq4Text:
        'Ouvrez la page de détails du stage et utilisez les coordonnées disponibles.',
      stillNeedHelp: "Besoin d'aide ?",
      contactText1: 'Nous sommes là pour vous aider.',
      contactText2: 'N’hésitez pas à nous contacter directement.',
      contactSupport: 'Contacter le support',
      getInTouch: 'Entrer en contact',
      modalTitle: 'Contacter le support',
      email: 'Email : support@stagio.com',
      responseTime: 'Temps de réponse : sous 24 heures',
      modalNote:
        'Merci de joindre des captures et les détails de la page en cas de problème.',
    },
    AR: {
      title: 'مركز المساعدة',
      subtitle: 'كيف يمكننا مساعدتك اليوم؟',
      searchPlaceholder: 'ابحث عن مقال...',
      registration: 'التسجيل',
      registrationShort: 'مساعدة في إنشاء الحساب وتسجيل الدخول',
      registration1:
        'أنشئ حسابك باستخدام بريدك الأكاديمي وأكمل استمارة التسجيل.',
      registration2:
        'بعد التسجيل، استخدم بريدك الإلكتروني وكلمة المرور لتسجيل الدخول.',
      registration3:
        'إذا فشل تسجيل الدخول، تأكد من صحة كلمة المرور وأن الحساب موجود مسبقًا.',
      internships: 'البحث عن التربصات',
      internshipsShort: 'كيفية البحث والتقديم على التربص',
      internships1: 'اذهب إلى صفحة التربصات لتصفح العروض المتاحة.',
      internships2:
        'استخدم البحث والفلاتر لتضييق النتائج حسب الولاية أو التقنية أو النوع.',
      internships3:
        'اضغط على أي بطاقة تربص لعرض التفاصيل ثم اضغط على قدّم الآن.',
      account: 'الحساب والإعدادات',
      accountShort: 'إدارة ملفك الشخصي وتفضيلاتك',
      account1: 'افتح صفحة الملف الشخصي لتحديث معلوماتك الشخصية.',
      account2:
        'يمكنك رفع صورة شخصية وتحديث رقم الهاتف ورفع سيرتك الذاتية.',
      account3:
        'احفظ التغييرات حتى تظهر تحديثاتك عبر كامل المنصة.',
      technical: 'مشاكل تقنية',
      technicalShort: 'استكشاف الأخطاء والدعم التقني',
      technical1:
        'قم بتحديث الصفحة إذا لم يتم تحديث المحتوى مباشرة.',
      technical2:
        'تحقق من صلاحيات التخزين في المتصفح إذا فشل الرفع.',
      technical3:
        'إذا استمرت المشكلة، تواصل مع الدعم مع صورة وشرح واضح للمشكلة.',
      security: 'الأمان والخصوصية',
      securityShort: 'حماية معلوماتك الشخصية',
      security1: 'احتفظ ببيانات الدخول الخاصة بك بشكل خاص.',
      security2:
        'لا تقم برفع وثائق حساسة لا علاقة لها بملفك الخاص بالتربص.',
      security3:
        'استخدم كلمة مرور قوية وسجّل الخروج بعد استخدام الأجهزة المشتركة.',
      feedback: 'الآراء والاقتراحات',
      feedbackShort: 'شارك أفكارك والتحسينات المقترحة',
      feedback1:
        'يمكنك إرسال ملاحظات لتحسين سهولة الاستخدام والخصائص.',
      feedback2:
        'أبلغ عن الصفحات غير الواضحة أو الإجراءات الناقصة أو مشاكل التصميم.',
      feedback3:
        'الاقتراحات البنّاءة تساعد في تحسين تجربة الطالب.',
      contactSupportArticle: 'الاتصال بالدعم',
      contactSupportShort: 'تواصل مع فريق الدعم الخاص بنا',
      contactArticle1:
        'استخدم قسم الاتصال أدناه للوصول إلى الدعم.',
      contactArticle2:
        'اشرح مشكلتك بوضوح مع ذكر اسم الصفحة والإجراء الذي قمت به.',
      contactArticle3:
        'أرفق لقطات شاشة عند الحاجة لتسريع الدعم.',
      faqTitle: 'الأسئلة الشائعة',
      faqSubtitle: 'إجابات سريعة على أكثر أسئلة الطلاب شيوعًا.',
      faq1Title: 'كيف أقدّم على تربص؟',
      faq1Text:
        'اذهب إلى صفحة التربصات، اختر الفرصة المناسبة لمهاراتك، ثم اضغط على قدّم الآن.',
      faq2Title: 'كيف يمكنني تحديث معلومات ملفي الشخصي؟',
      faq2Text:
        'افتح الملف الشخصي من الشريط الجانبي، عدل بياناتك الشخصية والدراسية، ثم اضغط حفظ التغييرات.',
      faq3Title: 'كيف أعرف إذا تم قبول طلبي؟',
      faq3Text:
        'يمكنك التحقق من صفحة الطلبات لمتابعة الحالة الحالية لجميع طلبات التربص الخاصة بك.',
      faq4Title: 'كيف يمكنني التواصل مع مسؤول التوظيف؟',
      faq4Text:
        'افتح صفحة تفاصيل التربص واستخدم معلومات الاتصال المتوفرة عند وجودها.',
      stillNeedHelp: 'هل ما زلت بحاجة للمساعدة؟',
      contactText1: 'نحن هنا لمساعدتك.',
      contactText2: 'لا تتردد في التواصل معنا مباشرة.',
      contactSupport: 'اتصل بالدعم',
      getInTouch: 'تواصل معنا',
      modalTitle: 'اتصل بالدعم',
      email: 'البريد الإلكتروني: support@stagio.com',
      responseTime: 'مدة الرد: خلال 24 ساعة',
      modalNote:
        'يرجى تضمين لقطات الشاشة وتفاصيل الصفحة عند الإبلاغ عن مشكلة.',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const [searchTerm, setSearchTerm] = useState('')
  const [activeArticle, setActiveArticle] = useState(t.registration)
  const [openFaq, setOpenFaq] = useState(null)
  const [showContactModal, setShowContactModal] = useState(false)

  const helpArticles = useMemo(() => [
  {
    title: t.registration,
    shortText: t.registrationShort,
    icon: <MdDescription />,
    wide: true,
    content: [t.registration1, t.registration2, t.registration3],
  },
  {
    title: t.internships,
    shortText: t.internshipsShort,
    icon: <MdSearch />,
    content: [t.internships1, t.internships2, t.internships3],
  },
  {
    title: t.account,
    shortText: t.accountShort,
    icon: <MdSettings />,
    content: [t.account1, t.account2, t.account3],
  },
  {
    title: t.technical,
    shortText: t.technicalShort,
    icon: <MdManageAccounts />,
    content: [t.technical1, t.technical2, t.technical3],
  },
  {
    title: t.security,
    shortText: t.securityShort,
    icon: <MdSecurity />,
    content: [t.security1, t.security2, t.security3],
  },
  {
    title: t.feedback,
    shortText: t.feedbackShort,
    icon: <MdFeedback />,
    content: [t.feedback1, t.feedback2, t.feedback3],
  },
  {
    title: t.contactSupportArticle,
    shortText: t.contactSupportShort,
    icon: <MdSupportAgent />,
    content: [t.contactArticle1, t.contactArticle2, t.contactArticle3],
  },
], [t])
  const faqItems = [
    {
      title: t.faq1Title,
      text: t.faq1Text,
    },
    {
      title: t.faq2Title,
      text: t.faq2Text,
    },
    {
      title: t.faq3Title,
      text: t.faq3Text,
    },
    {
      title: t.faq4Title,
      text: t.faq4Text,
    },
  ]

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return helpArticles

    return helpArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.shortText.toLowerCase().includes(query) ||
        article.content.some((line) => line.toLowerCase().includes(query)),
    )
  }, [searchTerm, helpArticles])

  const currentArticle =
    helpArticles.find((article) => article.title === activeArticle) || helpArticles[0]

  const handleOpenArticle = (title) => {
    setActiveArticle(title)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()

    if (!filteredArticles.length) return
    setActiveArticle(filteredArticles[0].title)
  }

  return (
    <StudentLayout>
      <section className="student-help-page">
        <div className="student-help-top-row">
          <div className="student-page-head help-head">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <form className="student-help-top-search" onSubmit={handleSearchSubmit}>
            <MdSearch />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
        </div>

        <section className="student-help-main-card">
          <div className="student-help-grid">
            {filteredArticles.map((card) => (
              <article
                key={card.title}
                className={`student-help-card ${card.wide ? 'wide' : ''} ${
                  currentArticle.title === card.title ? 'active' : ''
                }`}
                onClick={() => handleOpenArticle(card.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleOpenArticle(card.title)
                  }
                }}
              >
                <div className="student-help-card-left">
                  <div className={`student-help-card-icon ${card.wide ? 'doc' : ''}`}>
                    {card.icon}
                  </div>

                  <div className="student-help-card-text">
                    <h3>{card.title}</h3>
                    <p>{card.shortText}</p>
                  </div>
                </div>

                {card.wide ? (
                  <div className="student-help-card-arrow">
                    <MdKeyboardArrowRight />
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          <section className="student-help-article-panel">
            <div className="student-help-article-head">
              <h3>{currentArticle.title}</h3>
              <p>{currentArticle.shortText}</p>
            </div>

            <ul className="student-help-article-list">
              {currentArticle.content.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="student-help-faq-card">
            <div className="student-help-card-head">
              <h3>{t.faqTitle}</h3>
              <p>{t.faqSubtitle}</p>
            </div>

            <div className="student-help-faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index

                return (
                  <article className="student-help-faq-item" key={item.title}>
                    <div className="student-help-faq-top">
                      <h4>{item.title}</h4>
                      <button
                        type="button"
                        className="student-help-faq-toggle"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        {isOpen ? <MdRemove /> : <MdAdd />}
                      </button>
                    </div>

                    {isOpen ? <p>{item.text}</p> : null}
                  </article>
                )
              })}
            </div>
          </section>

          <div className="student-help-contact-box">
            <div className="student-help-contact-content">
              <h3>{t.stillNeedHelp}</h3>
              <p>
                {t.contactText1}
                <br />
                {t.contactText2}
              </p>

              <button
                type="button"
                className="student-help-contact-link-btn"
                onClick={() => setShowContactModal(true)}
              >
                <MdWavingHand />
                <span>{t.contactSupport}</span>
              </button>

              <button
                type="button"
                className="student-help-contact-btn"
                onClick={() => setShowContactModal(true)}
              >
                {t.getInTouch}
              </button>
            </div>

            <div className="student-help-contact-illustration">
              <div className="student-help-illustration-box">
                <div className="student-help-illustration-avatar">
                  <span className="head"></span>
                  <span className="body"></span>
                  <span className="laptop"></span>
                  <span className="headset left"></span>
                  <span className="headset right"></span>
                  <span className="mic"></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {showContactModal ? (
          <div className="student-help-modal-overlay" onClick={() => setShowContactModal(false)}>
            <div
              className="student-help-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="student-help-modal-head">
                <h3>{t.modalTitle}</h3>
                <button
                  type="button"
                  className="student-help-modal-close"
                  onClick={() => setShowContactModal(false)}
                >
                  <MdClose />
                </button>
              </div>

              <div className="student-help-modal-body">
                <p>{t.email}</p>
                <p>{t.responseTime}</p>
                <p>{t.modalNote}</p>
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </StudentLayout>
  )
}

export default StudentHelpPage