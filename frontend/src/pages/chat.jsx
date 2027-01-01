import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import {
  MessageCircle,
  Users,
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  ArrowLeft,
  User,
  Settings,
  Shield,
  Lock,
  Bell,
  Palette,
  HelpCircle,
  LogOut,
  CheckCheck,
  Sun,
  Moon,
  Trash2,
  X
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const initialContacts = [
  {
    id: 1,
    name: 'Alex Morgan',
    initial: 'A',
    color: '#3b82f6',
    online: true,
    unread: 2,
    role: 'Security Engineer'
  },
  {
    id: 2,
    name: 'Sophia Williams',
    initial: 'S',
    color: '#8b5cf6',
    online: true,
    unread: 0,
    role: 'Frontend Lead'
  },
  {
    id: 3,
    name: 'Daniel James',
    initial: 'D',
    color: '#14b8a6',
    online: false,
    unread: 0,
    role: 'Backend Developer'
  },
  {
    id: 4,
    name: 'Emma Wilson',
    initial: 'E',
    color: '#ec4899',
    online: false,
    unread: 0,
    role: 'Product Designer'
  },
  {
    id: 5,
    name: 'Ryan Thomas',
    initial: 'R',
    color: '#f59e0b',
    online: false,
    unread: 0,
    role: 'Researcher'
  }
]

const startingMessages = {
  1: [
    { id: 1, text: 'Hey! How are you?', sent: false, time: '10:38 AM' },
    { id: 2, text: "I'm doing great! How about you?", sent: true, time: '10:40 AM' },
    { id: 3, text: 'Doing well! Working on the new project?', sent: false, time: '10:41 AM' },
    { id: 4, text: 'Yes! LATTICE is coming together nicely.', sent: true, time: '10:42 AM' }
  ],
  2: [
    { id: 1, text: 'See you tomorrow!', sent: false, time: '9:30 AM' }
  ],
  3: [
    { id: 1, text: 'That sounds great.', sent: false, time: 'Yesterday' }
  ],
  4: [
    { id: 1, text: 'Thank you 😊', sent: false, time: 'Yesterday' }
  ],
  5: [
    { id: 1, text: 'Got it!', sent: false, time: 'Monday' }
  ]
}

const quickEmojis = ['😊', '👍', '❤️', '🔥', '😂', '🎉', '🙌', '🚀', '✨', '👏', '🤝', '🔒']

function Avatar({ initial, color, size = 44 }) {
  return (
    <div className="avatar-wrap" style={{ width: size, height: size, minWidth: size }}>
      <div
        className="avatar"
        style={{
          width: size,
          height: size,
          minWidth: size,
          background: `linear-gradient(135deg, ${color}, ${color}cc)`,
          fontSize: size * 0.4
        }}
      >
        {initial}
      </div>

    </div>
  )
}

export default function Chat() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  const [contacts, setContacts] = useState(initialContacts)
  const [activeTab, setActiveTab] = useState('chats')
  const [selected, setSelected] = useState(1)
  const [messages, setMessages] = useState(startingMessages)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [chatSearchOpen, setChatSearchOpen] = useState(false)
  const [chatSearch, setChatSearch] = useState('')
  const [profileOpen, setProfileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [emojiOpen, setEmojiOpen] = useState(false)
  const [showMobileChat, setShowMobileChat] = useState(false)

  const messageEndRef = useRef(null)
  const profileRef = useRef(null)
  const moreRef = useRef(null)
  const emojiRef = useRef(null)

  const currentContact = contacts.find(c => c.id === selected)
  const activeMessages = messages[selected] || []

  const visibleMessages = chatSearch.trim()
    ? activeMessages.filter(m =>
      m.text.toLowerCase().includes(chatSearch.trim().toLowerCase())
    )
    : activeMessages

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeMessages.length, selected])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
      if (emojiRef.current && !emojiRef.current.contains(event.target)) {
        setEmojiOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getLastMessage = (contactId) => {
    const list = messages[contactId] || []
    return list[list.length - 1] || null
  }

  const sendMessage = (e) => {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || !selected) return

    const newMessage = {
      id: Date.now(),
      text: trimmed,
      sent: true,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    setMessages(prev => ({
      ...prev,
      [selected]: [...(prev[selected] || []), newMessage]
    }))
    setMessage('')
    setEmojiOpen(false)
  }

  const openContact = (id) => {
    setSelected(id)
    setShowMobileChat(true)
    setChatSearchOpen(false)
    setChatSearch('')
    setMoreOpen(false)
    setContacts(prev =>
      prev.map(contact =>
        contact.id === id ? { ...contact, unread: 0 } : contact
      )
    )
  }

  const clearConversation = () => {
    setMoreOpen(false)
    if (!selected) return
    if (window.confirm('Clear all messages in this conversation?')) {
      setMessages(prev => ({ ...prev, [selected]: [] }))
    }
  }

  const openSettings = (page = 'Settings') => {
    const routes = {
      'My Profile': '/profile',
      'Settings': '/profile/settings',
      'Privacy': '/profile/settings',
      'Security & Encryption': '/profile/security',
      'Notifications': '/profile/notifications',
      'Appearance': '/profile/appearance',
      'Help': '/profile/help'
    }

    setProfileOpen(false)
    navigate(routes[page] || '/profile/settings')
  }

  const handleLogout = () => {
    setProfileOpen(false)
    if (window.confirm('Are you sure you want to log out?')) {
      navigate('/login')
    }
  }

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalUnread = contacts.reduce((sum, c) => sum + c.unread, 0)

  return (
    <div className="lattice-app">
      <style>{`
        * { box-sizing: border-box; }

        button, input { font: inherit; }
        button { cursor: pointer; }

        .lattice-app {
          height: 100dvh;
          width: 100%;
          overflow: hidden;
          background: var(--bg-page);
          color: var(--text-primary);
        }

        .chat-shell {
          height: 100%;
          width: 100%;
          display: flex;
          background: var(--bg-surface);
        }

        /* Sidebar */
        .sidebar {
          width: 340px;
          min-width: 280px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid var(--border-color);
          background: var(--bg-sidebar);
          flex-shrink: 0;
        }

        .side-header {
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 18px;
          border-bottom: 1px solid var(--border-subtle);
          flex-shrink: 0;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .brand-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #2563eb, #6366f1);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .icon-btn {
          border: 0;
          color: var(--text-secondary);
          background: transparent;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .icon-btn:hover,
        .icon-btn.active {
          background: rgba(59, 130, 246, 0.14);
          color: #3b82f6;
        }

        .avatar-wrap {
          position: relative;
          display: inline-flex;
          flex-shrink: 0;
        }

        .avatar {
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #ffffff;
          font-weight: 700;
          flex-shrink: 0;
          user-select: none;
        }

        .status-dot {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #22c55e;
          border: 2px solid var(--bg-sidebar);
        }

        .profile-wrap,
        .menu-wrap,
        .emoji-wrap {
          position: relative;
        }

        .profile-button {
          border: 2px solid #3b82f6;
          border-radius: 50%;
          padding: 2px;
          background: transparent;
          display: inline-flex;
          transition: transform 0.15s ease;
        }

        .profile-button:hover {
          transform: scale(1.04);
        }

        .profile-menu,
        .more-menu {
          position: absolute;
          right: 0;
          top: 46px;
          z-index: 30;
          width: 232px;
          padding: 8px;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          background: var(--bg-surface);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28);
        }

        .more-menu {
          width: 200px;
          top: 42px;
        }

        .profile-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 8px 12px;
          border-bottom: 1px solid var(--border-subtle);
          margin-bottom: 6px;
        }

        .profile-info strong {
          display: block;
          font-size: 13px;
          color: var(--text-primary);
        }

        .profile-info small {
          display: block;
          color: var(--text-muted);
          margin-top: 2px;
          font-size: 11px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 9px 10px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--text-secondary);
          text-align: left;
          font-size: 13px;
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .menu-item:hover {
          background: rgba(59, 130, 246, 0.12);
          color: var(--text-primary);
        }

        .menu-item.logout {
          color: #ef4444;
        }

        .menu-item.logout:hover {
          background: rgba(239, 68, 68, 0.12);
          color: #ef4444;
        }

        .search-wrap {
          margin: 14px 14px 10px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-input);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          transition: border-color 0.15s ease;
        }

        .search-wrap:focus-within {
          border-color: #3b82f6;
        }

        .search-wrap input {
          width: 100%;
          padding: 10px 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--text-primary);
          font-size: 13px;
        }

        .search-wrap input::placeholder {
          color: var(--text-muted);
        }

        .section-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 18px 8px;
          color: var(--text-muted);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
        }

        .contact-list {
          flex: 1;
          overflow-y: auto;
          padding: 0 8px 8px;
        }

        .contact-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          margin-bottom: 3px;
          border: 0;
          border-radius: 11px;
          width: 100%;
          text-align: left;
          color: var(--text-primary);
          background: transparent;
          transition: background-color 0.15s ease;
        }

        .contact-row:hover {
          background: rgba(59, 130, 246, 0.08);
        }

        .contact-row.active {
          background: rgba(59, 130, 246, 0.15);
        }

        .contact-row.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 10px;
          bottom: 10px;
          width: 3px;
          border-radius: 999px;
          background: #3b82f6;
        }

        .contact-details {
          flex: 1;
          min-width: 0;
        }

        .contact-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .contact-name {
          font-size: 13.5px;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .contact-time {
          font-size: 11px;
          color: var(--text-muted);
          white-space: nowrap;
        }

        .contact-message {
          margin-top: 3px;
          font-size: 12px;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .unread {
          background: #2563eb;
          color: #ffffff;
          border-radius: 999px;
          min-width: 19px;
          height: 19px;
          padding: 0 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .bottom-nav {
          height: 60px;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          padding: 6px;
          gap: 6px;
          background: var(--bg-sidebar);
          flex-shrink: 0;
        }

        .nav-item {
          position: relative;
          flex: 1;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font-size: 12px;
          font-weight: 600;
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .nav-item:hover {
          background: rgba(59, 130, 246, 0.08);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: rgba(59, 130, 246, 0.15);
          color: #3b82f6;
        }

        /* Main Chat */
        .main-chat {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          background: var(--bg-page);
        }

        .chat-header {
          height: 68px;
          padding: 0 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-bottom: 1px solid var(--border-subtle);
          background: var(--bg-surface);
          flex-shrink: 0;
        }

        .chat-person {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .chat-person strong {
          display: block;
          font-size: 14.5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .chat-person small {
          display: block;
          font-size: 11.5px;
          margin-top: 2px;
          color: var(--text-muted);
        }

        .chat-person small.online {
          color: #22c55e;
        }

        .chat-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .secure-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 11px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 600;
          background: rgba(34, 197, 94, 0.12);
          color: #22c55e;
          border: 1px solid rgba(34, 197, 94, 0.25);
          white-space: nowrap;
        }

        .chat-search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 22px;
          border-bottom: 1px solid var(--border-subtle);
          background: var(--bg-sidebar);
        }

        .chat-search-bar input {
          flex: 1;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--text-primary);
          font-size: 13px;
        }

        .messages {
          flex: 1;
          overflow-y: auto;
          padding: 24px clamp(16px, 5%, 64px);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .date-chip {
          align-self: center;
          color: var(--text-muted);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 5px 14px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 600;
        }

        .encryption-banner {
          align-self: center;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          max-width: 440px;
          text-align: center;
          padding: 8px 14px;
          margin: 4px 0 12px;
          border-radius: 10px;
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.18);
          color: var(--text-secondary);
          font-size: 11.5px;
        }

        .message-row {
          display: flex;
        }

        .message-row.sent {
          justify-content: flex-end;
        }

        .bubble {
          max-width: min(72%, 520px);
          padding: 10px 14px 7px;
          border-radius: 16px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--text-primary);
          overflow-wrap: anywhere;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .sent .bubble {
          background: linear-gradient(135deg, #2563eb, #4f46e5);
          border-color: transparent;
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }

        .received .bubble {
          border-bottom-left-radius: 4px;
        }

        .message-time {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
          font-size: 10px;
          margin-top: 4px;
          color: var(--text-muted);
        }

        .sent .message-time {
          color: rgba(255, 255, 255, 0.78);
        }

        .composer-wrap {
          padding: 14px 22px 18px;
          border-top: 1px solid var(--border-subtle);
          background: var(--bg-surface);
          flex-shrink: 0;
        }

        .composer {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 6px 6px 10px;
          border-radius: 14px;
          border: 1px solid var(--border-color);
          background: var(--bg-input);
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .composer:focus-within {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.14);
        }

        .composer input {
          flex: 1;
          min-width: 0;
          padding: 9px 6px;
          border: 0;
          outline: none;
          background: transparent;
          color: var(--text-primary);
          font-size: 13.5px;
        }

        .composer input::placeholder {
          color: var(--text-muted);
        }

        .send-btn {
          width: 40px;
          height: 40px;
          border: 0;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #ffffff;
          background: linear-gradient(135deg, #2563eb, #4f46e5);
          transition: transform 0.15s ease, opacity 0.15s ease;
          flex-shrink: 0;
        }

        .send-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.08);
        }

        .send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .emoji-popover {
          position: absolute;
          bottom: 48px;
          left: 0;
          z-index: 30;
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 4px;
          padding: 8px;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          background: var(--bg-surface);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
        }

        .emoji-btn {
          border: 0;
          background: transparent;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          font-size: 18px;
          display: grid;
          place-items: center;
        }

        .emoji-btn:hover {
          background: rgba(59, 130, 246, 0.14);
        }

        .empty-chat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--text-muted);
          padding: 28px;
        }

        .empty-icon {
          width: 68px;
          height: 68px;
          border-radius: 20px;
          display: grid;
          place-items: center;
          background: rgba(59, 130, 246, 0.12);
          color: #3b82f6;
          margin-bottom: 16px;
        }

        .empty-chat strong {
          color: var(--text-primary);
          font-size: 16px;
        }

        .empty-chat p {
          font-size: 13px;
          line-height: 1.6;
          max-width: 320px;
          margin-top: 8px;
        }

        .no-results {
          text-align: center;
          padding: 24px 16px;
          color: var(--text-muted);
          font-size: 13px;
        }

        .back-button {
          display: none;
        }

        @media (max-width: 760px) {
          .sidebar {
            width: 100%;
            min-width: 0;
            border-right: 0;
          }

          .main-chat {
            width: 100%;
          }

          .chat-shell.mobile-chat-open .sidebar {
            display: none;
          }

          .chat-shell:not(.mobile-chat-open) .main-chat {
            display: none;
          }

          .back-button {
            display: inline-flex;
          }

          .chat-header {
            padding: 0 12px;
          }

          .secure-pill {
            display: none;
          }

          .messages {
            padding: 18px 14px;
          }

          .composer-wrap {
            padding: 10px 12px 14px;
          }

          .bubble {
            max-width: 84%;
          }
        }
      `}</style>

      <div className={`chat-shell ${showMobileChat ? 'mobile-chat-open' : ''}`}>
        {/* LEFT SIDEBAR */}
        <aside className="sidebar">
          <div className="side-header">
            <div className="brand">
              <div className="brand-mark">
                <MessageCircle size={18} />
              </div>
              LATTICE
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <div className="profile-wrap" ref={profileRef}>
                <button
                  type="button"
                  className="profile-button"
                  onClick={() => setProfileOpen(prev => !prev)}
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                >
                  <Avatar initial="G" color="#2563eb" size={32} />
                </button>

                {profileOpen && (
                  <div className="profile-menu">
                    <div className="profile-info">
                      <Avatar initial="G" color="#2563eb" size={38} />
                      <div>
                        <strong>Gayathri</strong>
                        <small>My LATTICE account</small>
                      </div>
                    </div>

                    <button type="button" className="menu-item" onClick={() => openSettings('My Profile')}>
                      <User size={16} />
                      My Profile
                    </button>
                    <button type="button" className="menu-item" onClick={() => openSettings('Settings')}>
                      <Settings size={16} />
                      Settings
                    </button>
                    <button type="button" className="menu-item" onClick={() => openSettings('Security & Encryption')}>
                      <Shield size={16} />
                      Security & Encryption
                    </button>
                    <button type="button" className="menu-item" onClick={() => openSettings('Notifications')}>
                      <Bell size={16} />
                      Notifications
                    </button>
                    <button type="button" className="menu-item" onClick={() => openSettings('Appearance')}>
                      <Palette size={16} />
                      Appearance
                    </button>
                    <button type="button" className="menu-item" onClick={() => openSettings('Help')}>
                      <HelpCircle size={16} />
                      Help
                    </button>
                    <button type="button" className="menu-item logout" onClick={handleLogout}>
                      <LogOut size={16} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="search-wrap">
            <Search size={16} color="var(--text-muted)" />
            <input
              placeholder={activeTab === 'chats' ? 'Search conversations...' : 'Search contacts...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="icon-btn"
                style={{ width: 26, height: 26 }}
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="section-label">
            <span>{activeTab === 'chats' ? 'Messages' : 'Contacts'}</span>
            <span>{filteredContacts.length}</span>
          </div>

          {/* CONTACT LIST */}
          <div className="contact-list">
            {filteredContacts.map(contact => {
              const lastMsg = getLastMessage(contact.id)
              return (
                <button
                  type="button"
                  key={contact.id}
                  className={`contact-row ${selected === contact.id ? 'active' : ''}`}
                  onClick={() => openContact(contact.id)}
                >
                  <Avatar
                    initial={contact.initial}
                    color={contact.color}
                    size={42}
                    online={contact.online}
                  />

                  <div className="contact-details">
                    <div className="contact-top">
                      <span className="contact-name">{contact.name}</span>
                      {activeTab === 'chats' && lastMsg && (
                        <span className="contact-time">{lastMsg.time}</span>
                      )}
                    </div>

                    <div className="contact-top">
                      <span className="contact-message">
                        {activeTab === 'chats'
                          ? lastMsg
                            ? `${lastMsg.sent ? 'You: ' : ''}${lastMsg.text}`
                            : 'No messages yet'
                          : contact.role}
                      </span>

                      {activeTab === 'chats' && contact.unread > 0 && (
                        <span className="unread">{contact.unread}</span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}

            {filteredContacts.length === 0 && (
              <p className="no-results">No matches found for "{search}".</p>
            )}
          </div>

          {/* BOTTOM NAVIGATION */}
          <nav className="bottom-nav">
            <button
              type="button"
              className={`nav-item ${activeTab === 'chats' ? 'active' : ''}`}
              onClick={() => setActiveTab('chats')}
            >
              <MessageCircle size={18} />
              Chats
              {totalUnread > 0 && <span className="unread">{totalUnread}</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === 'contacts' ? 'active' : ''}`}
              onClick={() => setActiveTab('contacts')}
            >
              <Users size={18} />
              Contacts
            </button>
          </nav>
        </aside>

        {/* MAIN CHAT AREA */}
        <main className="main-chat">
          {currentContact ? (
            <>
              <header className="chat-header">
                <div className="chat-person">
                  <button
                    type="button"
                    className="icon-btn back-button"
                    onClick={() => setShowMobileChat(false)}
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <Avatar
                    initial={currentContact.initial}
                    color={currentContact.color}
                    size={40}
                    online={currentContact.online}
                  />

                  <div style={{ minWidth: 0 }}>
                    <strong>{currentContact.name}</strong>
                  </div>
                </div>

                <div className="chat-actions">
                  <button
                    type="button"
                    className={`icon-btn ${chatSearchOpen ? 'active' : ''}`}
                    title="Search in conversation"
                    aria-label="Search in conversation"
                    onClick={() => {
                      setChatSearchOpen(prev => !prev)
                      if (chatSearchOpen) setChatSearch('')
                    }}
                  >
                    <Search size={18} />
                  </button>

                  <div className="menu-wrap" ref={moreRef}>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Conversation options"
                      aria-label="Conversation options"
                      onClick={() => setMoreOpen(prev => !prev)}
                    >
                      <MoreVertical size={18} />
                    </button>

                    {moreOpen && (
                      <div className="more-menu">
                        <button
                          type="button"
                          className="menu-item"
                          onClick={() => {
                            setMoreOpen(false)
                            navigate('/profile/security')
                          }}
                        >
                          <Lock size={15} />
                          Encryption info
                        </button>
                        <button
                          type="button"
                          className="menu-item logout"
                          onClick={clearConversation}
                        >
                          <Trash2 size={15} />
                          Clear messages
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </header>

              {chatSearchOpen && (
                <div className="chat-search-bar">
                  <Search size={15} color="var(--text-muted)" />
                  <input
                    autoFocus
                    placeholder="Search messages in this chat..."
                    value={chatSearch}
                    onChange={e => setChatSearch(e.target.value)}
                  />
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 28, height: 28 }}
                    onClick={() => {
                      setChatSearch('')
                      setChatSearchOpen(false)
                    }}
                    aria-label="Close message search"
                  >
                    <X size={15} />
                  </button>
                </div>
              )}

              <section className="messages">
                <div className="date-chip">Today</div>

                <div className="encryption-banner">
                  <Lock size={13} style={{ flexShrink: 0, color: '#3b82f6' }} />
                  <span>LATTICE dedicated messaging preview · backend encryption not yet connected.</span>
                </div>

                {visibleMessages.map(msg => (
                  <div key={msg.id} className={`message-row ${msg.sent ? 'sent' : 'received'}`}>
                    <div className="bubble">
                      {msg.text}
                      <div className="message-time">
                        {msg.time}
                        {msg.sent && <CheckCheck size={13} />}
                      </div>
                    </div>
                  </div>
                ))}

                {visibleMessages.length === 0 && (
                  <div className="no-results">
                    {chatSearch.trim()
                      ? `No messages matching "${chatSearch}".`
                      : `No messages yet. Say hello to ${currentContact.name}!`}
                  </div>
                )}

                <div ref={messageEndRef} />
              </section>

              <div className="composer-wrap">
                <form className="composer" onSubmit={sendMessage}>
                  <div className="emoji-wrap" ref={emojiRef}>
                    <button
                      type="button"
                      className={`icon-btn ${emojiOpen ? 'active' : ''}`}
                      title="Emoji"
                      aria-label="Insert emoji"
                      onClick={() => setEmojiOpen(prev => !prev)}
                    >
                      <Smile size={20} />
                    </button>

                    {emojiOpen && (
                      <div className="emoji-popover">
                        {quickEmojis.map(emoji => (
                          <button
                            key={emoji}
                            type="button"
                            className="emoji-btn"
                            onClick={() => {
                              setMessage(prev => prev + emoji)
                              setEmojiOpen(false)
                            }}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className="icon-btn"
                    title="Attach file"
                    aria-label="Attach file"
                    onClick={() => alert('File attachments will be connected later.')}
                  >
                    <Paperclip size={19} />
                  </button>

                  <input
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder={`Message ${currentContact.name}...`}
                  />

                  <button
                    className="send-btn"
                    type="submit"
                    disabled={!message.trim()}
                    aria-label="Send message"
                  >
                    <Send size={17} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="empty-chat">
              <div className="empty-icon">
                <MessageCircle size={32} />
              </div>
              <strong>Select a conversation</strong>
              <p>Choose a contact from the sidebar to start chatting in LATTICE.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
