import { FiPaperclip, FiSearch, FiChevronDown } from 'react-icons/fi'
import { useMemo, useRef, useState } from 'react'
import CompanyLayout from '../../components/company/CompanyLayout'
import { getCompanyMessages, setCompanyMessages } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-messages.css'

function CompanyMessagesPage() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Messages',
      search: 'Search messages...',
      all: 'All',
      unread: 'Unread',
      archived: 'Archived',
      selectAll: 'Select All',
      appliedDate: 'Applied Date',
      monday: 'Monday, April 22',
      chooseImage: 'Choose image',
      typeMessage: 'Type your message here...',
      send: 'Send',
      new: 'new',
      image: '📷 Image',
    },
    FR: {
      title: 'Messages',
      search: 'Rechercher...',
      all: 'Tous',
      unread: 'Non lus',
      archived: 'Archivés',
      selectAll: 'Tout sélectionner',
      appliedDate: 'Date de candidature',
      monday: 'Lundi, 22 Avril',
      chooseImage: 'Choisir une image',
      typeMessage: 'Tapez votre message...',
      send: 'Envoyer',
      new: 'nouveau',
      image: '📷 Image',
    },
    AR: {
      title: 'الرسائل',
      search: 'ابحث في الرسائل...',
      all: 'الكل',
      unread: 'غير مقروء',
      archived: 'مؤرشف',
      selectAll: 'تحديد الكل',
      appliedDate: 'تاريخ التقديم',
      monday: 'الإثنين 22 أفريل',
      chooseImage: 'اختيار صورة',
      typeMessage: 'اكتب رسالتك هنا...',
      send: 'إرسال',
      new: 'جديد',
      image: '📷 صورة',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const [threads, setThreads] = useState(getCompanyMessages())
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('All')
  const [selectedId, setSelectedId] = useState('thread-001')
  const [selectionMode, setSelectionMode] = useState(false)
const [selectedIds, setSelectedIds] = useState([])
  const [input, setInput] = useState('')
  const fileInputRef = useRef(null)

  const getUnreadCount = (thread) => {
    if (!thread?.messages?.length) return 0

    return thread.messages.filter(
      (message) => message.sender !== 'me' && message.read === false,
    ).length
  }

  const filteredThreads = useMemo(() => {
    return threads.filter((thread) => {
      const searchMatch = thread.candidateName.toLowerCase().includes(search.toLowerCase())
      const unreadCount = getUnreadCount(thread)

      const tabMatch =
        tab === 'All'
          ? true
          : tab === 'Unread'
          ? unreadCount > 0
          : thread.archived

      return searchMatch && tabMatch
    })
  }, [threads, search, tab])

  const activeThread =
    filteredThreads.find((thread) => thread.id === selectedId) || filteredThreads[0]

  const handleSelectThread = (threadId) => {
    setSelectedId(threadId)

    const selectedThread = threads.find((thread) => thread.id === threadId)
    if (!selectedThread) return

    const hasUnread = selectedThread.messages?.some(
      (message) => message.sender !== 'me' && message.read === false,
    )

    if (!hasUnread) return

    const updated = threads.map((thread) =>
      thread.id === threadId
        ? {
            ...thread,
            unreadCount: 0,
            messages: thread.messages.map((message) =>
              message.sender !== 'me' && message.read === false
                ? { ...message, read: true }
                : message,
            ),
          }
        : thread,
    )

    setThreads(updated)
    setCompanyMessages(updated)
  }

  const handleSend = () => {
    if (!input.trim() || !activeThread) return

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: input.trim(),
      time: '9:45 A.M',
      read: true,
      type: 'text',
    }

    const updated = threads.map((thread) =>
      thread.id === activeThread.id
        ? {
            ...thread,
            messages: [...thread.messages, newMessage],
            preview: input.trim(),
            updatedAt: 'now',
          }
        : thread,
    )

    setThreads(updated)
    setCompanyMessages(updated)
    setInput('')
  }
  const toggleSelect = (id) => {
  setSelectedIds((prev) =>
    prev.includes(id)
      ? prev.filter((i) => i !== id)
      : [...prev, id]
  )
}

const toggleSelectAll = () => {
  const ids = filteredThreads.map(t => t.id)

  if (selectedIds.length === ids.length) {
    setSelectedIds([])
  } else {
    setSelectedIds(ids)
  }
}

const deleteSelected = () => {
  const updated = threads.filter(t => !selectedIds.includes(t.id))
  setThreads(updated)
  setCompanyMessages(updated)
  setSelectedIds([])
}

const archiveSelected = () => {
  const updated = threads.map(t =>
    selectedIds.includes(t.id)
      ? { ...t, archived: true }
      : t
  )
  setThreads(updated)
  setCompanyMessages(updated)
  setSelectedIds([])
}

  const handleChooseImage = () => {
    fileInputRef.current?.click()
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file || !activeThread) return

    const imageUrl = URL.createObjectURL(file)

    const newImageMessage = {
      id: `img-${Date.now()}`,
      sender: 'me',
      text: '',
      image: imageUrl,
      fileName: file.name,
      time: '9:45 A.M',
      read: true,
      type: 'image',
    }

    const updated = threads.map((thread) =>
      thread.id === activeThread.id
        ? {
            ...thread,
            messages: [...thread.messages, newImageMessage],
            preview: t.image,
            updatedAt: 'now',
          }
        : thread,
    )

    setThreads(updated)
    setCompanyMessages(updated)
    e.target.value = ''
  }

  return (
    <CompanyLayout>
      <h1 className="company-page-main-title">{t.title}</h1>

      <div className="company-messages-layout">
        <div className="company-messages-sidebar">
          <div className="company-full-search company-messages-search">
            <FiSearch />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder={t.search}
            />
          </div>

          <div className="company-tabs company-message-tabs">
            {['All', 'Unread', 'Archived'].map((item) => (
              <button
                key={item}
                type="button"
                className={tab === item ? 'active' : ''}
                onClick={() => setTab(item)}
              >
                {item === 'All' ? t.all : item === 'Unread' ? t.unread : t.archived}
                {item === 'Archived' && <FiChevronDown className="company-tab-chevron" />}
              </button>
            ))}
          </div>

          {selectionMode && (
  <div className="company-message-select-all">
    <label>
      <input
        type="checkbox"
        checked={selectedIds.length === filteredThreads.length && filteredThreads.length > 0}
        onChange={toggleSelectAll}
      />
      <span>{t.selectAll}</span>
    </label>
  </div>
)}
{selectionMode && (
  <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
    <button onClick={archiveSelected}>📦 Archive</button>
    <button onClick={deleteSelected}>🗑 Delete</button>
    <button onClick={() => {
      setSelectionMode(false)
      setSelectedIds([])
    }}>
      ❌ Cancel
    </button>
  </div>
)}

          <div className="company-message-list">
            {filteredThreads.map((thread) => {
              const unreadCount = getUnreadCount(thread)

              return (
                <button
  key={thread.id}
  type="button"
  className={`company-message-item 
  ${activeThread?.id === thread.id ? 'active' : ''} 
  ${selectedIds.includes(thread.id) ? 'selected' : ''}
`}

  onMouseDown={() => {
    const timer = setTimeout(() => {
      setSelectionMode(true)
    }, 600)

    const cancel = () => clearTimeout(timer)
    document.addEventListener('mouseup', cancel, { once: true })
  }}

  onClick={() => {
    if (!selectionMode) {
      handleSelectThread(thread.id)
    } else {
      toggleSelect(thread.id)
    }
  }}
>
 
                  <img src={thread.avatar} alt={thread.candidateName} />

                  <div className="company-message-item-content">
                    <div className="company-message-item-top">
                      <strong>{thread.candidateName}</strong>
                      <span>{thread.updatedAt}</span>
                    </div>

                    <p>{thread.internshipTitle}</p>
                    <small>{thread.preview}</small>
                  </div>

                  {unreadCount > 0 && (
                    <span className={`company-message-badge ${unreadCount > 1 ? 'green' : 'yellow'}`}>
                      {unreadCount} {t.new}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {activeThread && (
          <div className="company-chat-panel">
            <div className="company-chat-header">
              <img src={activeThread.avatar} alt={activeThread.candidateName} />
              <div>
                <strong>{activeThread.candidateName}</strong>
                <p>{activeThread.internshipTitle}</p>
                <span>
                  {t.appliedDate} <b>{activeThread.appliedDate}</b>
                </span>
              </div>
            </div>

            <div className="company-chat-body">
              <div className="company-chat-divider">
                <span>{t.monday}</span>
              </div>

              {activeThread.messages.map((message) => (
                <div
                  key={message.id}
                  className={`company-chat-message-row ${message.sender === 'me' ? 'me' : 'them'}`}
                >
                  <div
                    className={`company-chat-bubble ${message.sender === 'me' ? 'me' : 'them'} ${
                      message.type === 'image' ? 'image-bubble' : ''
                    }`}
                  >
                    {message.type === 'image' ? (
                      <img src={message.image} alt={message.fileName || 'sent image'} />
                    ) : (
                      message.text
                    )}
                  </div>

                  <div className={`company-chat-time ${message.sender === 'me' ? 'me' : 'them'}`}>
                    {message.time}
                  </div>
                </div>
              ))}
            </div>

            <div className="company-chat-input">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="company-file-input"
                onChange={handleImageChange}
              />

              <button type="button" onClick={handleChooseImage} title={t.chooseImage}>
                <FiPaperclip />
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                type="text"
                placeholder={t.typeMessage}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend()
                }}
              />

              <button type="button" onClick={handleSend}>
                {t.send}
              </button>
            </div>
          </div>
        )}
      </div>
    </CompanyLayout>
  )
}

export default CompanyMessagesPage