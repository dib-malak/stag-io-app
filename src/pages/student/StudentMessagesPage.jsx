import { useEffect, useMemo, useRef, useState } from 'react'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-messages.css'
import { mockMessages } from '../../data/mockMessages'
import { useLanguage } from '../../useLanguage'
import {
  MdSearch,
  MdSend,
  MdMoreHoriz,
  MdAttachFile,
  MdInsertEmoticon,
} from 'react-icons/md'

const MESSAGE_STORAGE_KEY = 'stagio_student_messages'

function StudentMessagesPage() {
  const { selectedLanguage } = useLanguage()
  const fileInputRef = useRef(null)
  const chatBodyRef = useRef(null)

  const translations = {
    EN: {
      title: 'Messages',
      subtitle: 'Communicate with recruiters and track your conversations.',
      searchPlaceholder: 'Search for messages...',
      all: 'All',
      unread: 'Unread',
      noMessagesFound: 'No messages found',
      tryAnotherSearch: 'Try another search term.',
      minutesAgo: '2 min ago',
      typeMessage: 'Type a message...',
      noConversation: 'No conversation selected',
      selectThread: 'Select a message thread to start chatting.',
      noMessagesYet: 'No messages yet',
      now: 'now',
      attachmentSent: 'Attachment sent:',
      attachmentPreview: 'Attachment:',
    },
    FR: {
      title: 'Messages',
      subtitle: 'Communiquez avec les recruteurs et suivez vos conversations.',
      searchPlaceholder: 'Rechercher un message...',
      all: 'Tous',
      unread: 'Non lus',
      noMessagesFound: 'Aucun message trouvé',
      tryAnotherSearch: 'Essayez un autre mot-clé.',
      minutesAgo: 'il y a 2 min',
      typeMessage: 'Écrivez un message...',
      noConversation: 'Aucune conversation sélectionnée',
      selectThread: 'Sélectionnez une conversation pour commencer à discuter.',
      noMessagesYet: 'Aucun message pour le moment',
      now: 'maintenant',
      attachmentSent: 'Pièce jointe envoyée :',
      attachmentPreview: 'Pièce jointe :',
    },
    AR: {
      title: 'الرسائل',
      subtitle: 'تواصل مع مسؤولي التوظيف وتابع محادثاتك.',
      searchPlaceholder: 'ابحث عن الرسائل...',
      all: 'الكل',
      unread: 'غير المقروءة',
      noMessagesFound: 'لم يتم العثور على رسائل',
      tryAnotherSearch: 'جرّب كلمة بحث أخرى.',
      minutesAgo: 'منذ دقيقتين',
      typeMessage: 'اكتب رسالة...',
      noConversation: 'لم يتم اختيار محادثة',
      selectThread: 'اختر محادثة لبدء الدردشة.',
      noMessagesYet: 'لا توجد رسائل بعد',
      now: 'الآن',
      attachmentSent: 'تم إرسال مرفق:',
      attachmentPreview: 'مرفق:',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const buildInitialThreads = () => {
    const storedThreads = JSON.parse(localStorage.getItem(MESSAGE_STORAGE_KEY) || 'null')
    if (storedThreads && Array.isArray(storedThreads) && storedThreads.length) {
      return storedThreads
    }

    return mockMessages.map((thread, index) => ({
      ...thread,
      unread: index === 0 ? false : true,
      preview:
        thread.preview ||
        thread.messages?.[thread.messages.length - 1]?.text ||
        t.noMessagesYet,
      time:
        thread.time ||
        thread.messages?.[thread.messages.length - 1]?.time ||
        t.now,
    }))
  }

  const [threads, setThreads] = useState(buildInitialThreads)
  const [activeThreadId, setActiveThreadId] = useState(
    buildInitialThreads()[0]?.id || null,
  )
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [messageInput, setMessageInput] = useState('')

  useEffect(() => {
    localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(threads))
  }, [threads])

  useEffect(() => {
    if (!chatBodyRef.current) return
    chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
  }, [activeThreadId, threads])

  const filteredThreads = useMemo(() => {
    let result = [...threads]

    if (activeTab === 'Unread') {
      result = result.filter((thread) => thread.unread)
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase()

      result = result.filter(
        (thread) =>
          thread.company?.toLowerCase().includes(query) ||
          thread.recruiter?.toLowerCase().includes(query) ||
          thread.role?.toLowerCase().includes(query) ||
          thread.preview?.toLowerCase().includes(query),
      )
    }

    return result
  }, [threads, activeTab, searchTerm])

  const activeThread =
    threads.find((thread) => thread.id === activeThreadId) || filteredThreads[0] || null

  const formatNowTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const formatSidebarTime = () => {
    return t.now
  }

  const handleOpenThread = (threadId) => {
    setActiveThreadId(threadId)

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              unread: false,
            }
          : thread,
      ),
    )
  }

  const handleSendMessage = (e) => {
    e.preventDefault()

    const trimmedMessage = messageInput.trim()
    if (!trimmedMessage || !activeThread) return

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: trimmedMessage,
      time: formatNowTime(),
    }

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === activeThread.id
          ? {
              ...thread,
              messages: [...thread.messages, newMessage],
              preview: trimmedMessage,
              time: formatSidebarTime(),
              unread: false,
            }
          : thread,
      ),
    )

    setMessageInput('')
  }

  const handleAttachFile = (event) => {
    const file = event.target.files?.[0]
    if (!file || !activeThread) return

    const attachmentMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: `${t.attachmentSent} ${file.name}`,
      time: formatNowTime(),
    }

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === activeThread.id
          ? {
              ...thread,
              messages: [...thread.messages, attachmentMessage],
              preview: `${t.attachmentPreview} ${file.name}`,
              time: formatSidebarTime(),
              unread: false,
            }
          : thread,
      ),
    )

    event.target.value = ''
  }

  const unreadCount = threads.filter((thread) => thread.unread).length

  return (
    <StudentLayout>
      <section className="student-messages-page">
        <div className="student-messages-top-row">
          <div className="student-page-head messages-head">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <div className="student-messages-page-search">
            <MdSearch />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="student-messages-shell">
          <aside className="student-chat-sidebar">
            <div className="student-chat-sidebar-tabs">
              <button
                type="button"
                className={activeTab === 'All' ? 'active' : ''}
                onClick={() => setActiveTab('All')}
              >
                {t.all}
              </button>

              <button
                type="button"
                className={activeTab === 'Unread' ? 'active' : ''}
                onClick={() => setActiveTab('Unread')}
              >
                {t.unread}
                {unreadCount ? <span>{unreadCount}</span> : null}
              </button>
            </div>

            <div className="student-chat-list">
              {filteredThreads.length ? (
                filteredThreads.map((thread) => (
                  <article
                    key={thread.id}
                    className={`student-chat-thread ${
                      activeThread?.id === thread.id ? 'active' : ''
                    }`}
                    onClick={() => handleOpenThread(thread.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleOpenThread(thread.id)
                      }
                    }}
                  >
                    <div className="student-chat-thread-avatar">
                      {thread.logo ? (
                        <img src={thread.logo} alt={thread.company} />
                      ) : (
                        thread.company?.charAt(0)
                      )}
                    </div>

                    <div className="student-chat-thread-text">
                      <div className="student-chat-thread-top">
                        <h4>{thread.company}</h4>
                        <span>{thread.time}</span>
                      </div>

                      <p>{thread.preview}</p>

                      <div className="student-chat-thread-bottom">
                        <small>
                          {thread.messages?.[thread.messages.length - 1]?.time || t.minutesAgo}
                        </small>
                        {thread.unread ? <em className="student-chat-unread-dot"></em> : null}
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="student-chat-empty-list">
                  <h4>{t.noMessagesFound}</h4>
                  <p>{t.tryAnotherSearch}</p>
                </div>
              )}
            </div>
          </aside>

          <section className="student-chat-main">
            {activeThread ? (
              <>
                <div className="student-chat-header">
                  <div className="student-chat-user">
                    <div className="student-chat-user-avatar">
                      {activeThread.logo ? (
                        <img src={activeThread.logo} alt={activeThread.company} />
                      ) : (
                        activeThread.company?.charAt(0)
                      )}
                    </div>

                    <div className="student-chat-user-text">
                      <h3>{activeThread.recruiter}</h3>
                      <p>
                        {activeThread.role} | {activeThread.company?.toLowerCase()}
                      </p>
                    </div>
                  </div>

                  <button type="button" className="student-chat-more-btn">
                    <MdMoreHoriz />
                  </button>
                </div>

                <div className="student-chat-body" ref={chatBodyRef}>
                  {activeThread.messages.map((message, index) => (
                    <div
                      key={message.id || `${message.text}-${index}`}
                      className={`student-chat-bubble-row ${
                        message.sender === 'me' ? 'mine' : 'theirs'
                      }`}
                    >
                      {message.sender !== 'me' ? (
                        <div className="student-chat-inline-avatar">
                          {activeThread.logo ? (
                            <img src={activeThread.logo} alt={activeThread.company} />
                          ) : (
                            activeThread.company?.charAt(0)
                          )}
                        </div>
                      ) : null}

                      <div
                        className={`student-chat-bubble ${
                          message.sender === 'me' ? 'mine' : 'theirs'
                        }`}
                      >
                        <p>{message.text}</p>
                        <span>{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <form className="student-chat-input-bar" onSubmit={handleSendMessage}>
                  <button
                    type="button"
                    className="student-chat-attach-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <MdAttachFile />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    className="student-chat-hidden-file"
                    onChange={handleAttachFile}
                  />

                  <input
                    type="text"
                    placeholder={t.typeMessage}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                  />

                  <button type="button" className="student-chat-emoji-btn">
                    <MdInsertEmoticon />
                  </button>

                  <button type="submit" className="student-chat-send-btn">
                    <MdSend />
                  </button>
                </form>
              </>
            ) : (
              <div className="student-chat-main-empty">
                <h3>{t.noConversation}</h3>
                <p>{t.selectThread}</p>
              </div>
            )}
          </section>
        </div>
      </section>
    </StudentLayout>
  )
}

export default StudentMessagesPage