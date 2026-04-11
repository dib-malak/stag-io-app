import {
  FiChevronRight,
  FiSearch,
  FiFileText,
  FiBriefcase,
  FiEdit,
  FiMessageCircle,
} from 'react-icons/fi'
import CompanyLayout from '../../components/company/CompanyLayout'
import { mockCompanyHelpCenter } from '../../data/mockCompanyHelpCenter.js'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-help.css'

function CompanyHelpPage() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Help center',
      subtitle: 'Find answers to your questions about Stag.io',
      chatbot: 'talk to ChatBot',
      search: 'Search for a topic...',
      faqTitle: 'Frequently Asked Questions for companies',
    },
    FR: {
      title: "Centre d'aide",
      subtitle: 'Trouvez des réponses à vos questions sur Stag.io',
      chatbot: 'Parler au ChatBot',
      search: 'Rechercher un sujet...',
      faqTitle: 'Questions fréquentes pour les entreprises',
    },
    AR: {
      title: 'مركز المساعدة',
      subtitle: 'اعثر على إجابات لأسئلتك حول Stag.io',
      chatbot: 'التحدث مع المساعد',
      search: 'ابحث عن موضوع...',
      faqTitle: 'الأسئلة الشائعة للشركات',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const getIcon = (title) => {
    const t = title.toLowerCase()

    if (t.includes('build')) return <FiFileText />
    if (t.includes('apply')) return <FiBriefcase />
    if (t.includes('edit')) return <FiEdit />
    if (t.includes('contact')) return <FiMessageCircle />

    return <FiFileText />
  }

  return (
    <CompanyLayout>
      <div className="company-help-page">
        <div className="company-help-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="company-help-toolbar">
          <button type="button" className="company-chatbot-btn">
            <span className="company-chatbot-emoji">🤖</span>
            <span>{t.chatbot}</span>
          </button>

          <div className="company-full-search">
            <FiSearch />
            <input type="text" placeholder={t.search} />
          </div>
        </div>

        <h2>{t.faqTitle}</h2>

        <div className="company-faq-list">
          {mockCompanyHelpCenter.map((item) => (
            <button key={item.id} type="button" className="company-faq-item">
              <div className="company-faq-left">
                <span className="company-faq-icon">
                  {getIcon(item.title)}
                </span>

                <span className="company-faq-title">
                  {item.title}
                </span>

                {item.badge && (
                  <span className="company-faq-badge">
                    {item.badge}
                  </span>
                )}
              </div>

              <FiChevronRight className="company-faq-arrow" />
            </button>
          ))}
        </div>
      </div>
    </CompanyLayout>
  )
}

export default CompanyHelpPage