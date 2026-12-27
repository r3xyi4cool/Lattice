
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
  Phone,
  Video,
  Check
} from 'lucide-react'

const initialContacts = [
  {
    id: 1,
    name: 'Alex Morgan',
    initial: 'A',
    color: '#3978db',
    message: 'Hey! How are you?',
    time: '10:42 AM',
    online: true,
    unread: 2
  },
  {
    id: 2,
    name: 'Sophia Williams',
    initial: 'S',
    color: '#9865d5',
    message: 'See you tomorrow!',
    time: '9:30 AM',
    online: true,
    unread: 0
  },
  {
    id: 3,
    name: 'Daniel James',
    initial: 'D',
    color: '#269e91',
    message: 'That sounds great.',
    time: 'Yesterday',
    online: false,
    unread: 0
  },
  {
    id: 4,
    name: 'Emma Wilson',
    initial: 'E',
    color: '#d4779d',
    message: 'Thank you 😊',
    time: 'Yesterday',
    online: false,
    unread: 0
  },
  {
    id: 5,
    name: 'Ryan Thomas',
    initial: 'R',
    color: '#c18a42',
    message: 'Got it!',
    time: 'Monday',
    online: false,
    unread: 0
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

// Animated network background
function NetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animation

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    const dots = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      dots.forEach((dot, i) => {
        dot.x += dot.vx
        dot.y += dot.vy

        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1

        dots.slice(i + 1).forEach(other => {
          const dx = dot.x - other.x
          const dy = dot.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 135) {
            ctx.beginPath()
            ctx.moveTo(dot.x, dot.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(40, 145, 255, ${0.13 * (1 - distance / 135)})`
            ctx.stroke()
          }
        })

        ctx.beginPath()
        ctx.arc(dot.x, dot.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(80, 170, 255, 0.5)'
        ctx.fill()
      })

      animation = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animation)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="network-bg" />
}

// Reusable avatar
function Avatar({ initial, color, size = 46 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        minWidth: size,
        background: color,
        fontSize: size * 0.42
      }}
    >
      {initial}
    </div>
  )
}

export default function Chat() {
  const navigate = useNavigate()

  const [contacts] = useState(initialContacts)
  const [activeTab, setActiveTab] = useState('chats')
  const [selected, setSelected] = useState(1)
  const [messages, setMessages] = useState(startingMessages)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [profileOpen, setProfileOpen] = useState(false)
  const [showMobileChat, setShowMobileChat] = useState(false)

  const messageEndRef = useRef(null)

  const currentContact = contacts.find(c => c.id === selected)

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    })
  }, [messages, selected])

  // Send message
  const sendMessage = (e) => {
    e.preventDefault()

    if (!message.trim()) return

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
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
  }

  // Open conversation
  const openContact = (id) => {
    setSelected(id)
    setShowMobileChat(true)
  }

  // Navigate to separate profile pages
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

  // Logout
  const handleLogout = () => {
    setProfileOpen(false)

    const confirmed = window.confirm(
      'Are you sure you want to log out?'
    )

    if (confirmed) {
      navigate('/login')
    }
  }

  // Search contacts
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="lattice-app">

      <NetworkBackground />

      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #080d19;
          font-family: Inter, Arial, sans-serif;
          color: #eef4ff;
        }

        button, input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .lattice-app {
          position: relative;
          z-index: 1;
          height: 100dvh;
          min-height: 500px;
          padding: 18px;
          overflow: hidden;
        }

        .network-bg {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: -1;
        }

        .chat-shell {
          max-width: 1450px;
          height: 100%;
          margin: auto;
          display: flex;
          border: 1px solid #24334c;
          border-radius: 18px;
          overflow: hidden;
          background: rgba(10,17,31,.94);
          box-shadow: 0 20px 80px rgba(0,0,0,.35);
        }

        .sidebar {
          width: 355px;
          min-width: 300px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid #25334a;
          background: rgba(13,22,39,.96);
        }

        .side-header {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          border-bottom: 1px solid #25334a;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .brand-mark {
          width: 34px;
          height: 34px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#087bd8,#654be8);
          color: white;
        }

        .icon-btn {
          border: 0;
          color: #aabbd3;
          background: transparent;
          padding: 9px;
          border-radius: 9px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .icon-btn:hover {
          background: #1b2a42;
          color: white;
        }

        .profile-wrap {
          position: relative;
        }

        .profile-button {
          border: 2px solid #3887e9;
          border-radius: 50%;
          padding: 2px;
          background: transparent;
        }

        .profile-button .avatar {
          width: 36px !important;
          height: 36px !important;
          min-width: 36px !important;
        }

        .avatar {
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: white;
          font-weight: 700;
          flex-shrink: 0;
        }

        .profile-menu {
          position: absolute;
          right: 0;
          top: 49px;
          z-index: 20;
          width: 235px;
          padding: 9px;
          border: 1px solid #30415d;
          border-radius: 13px;
          background: #111d31;
          box-shadow: 0 15px 40px #0008;
        }

        .profile-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 8px 14px;
          border-bottom: 1px solid #2a3a52;
          margin-bottom: 6px;
        }

        .profile-info strong {
          display: block;
          font-size: 13px;
        }

        .profile-info small {
          display: block;
          color: #8296b3;
          margin-top: 4px;
          font-size: 11px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 11px;
          width: 100%;
          padding: 10px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #c4d1e5;
          text-align: left;
          font-size: 13px;
        }

        .menu-item:hover {
          background: #20324e;
          color: white;
        }

        .menu-item.logout {
          color: #ff8585;
        }

        .search-wrap {
          margin: 16px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 9px;
          background: #18253a;
          border: 1px solid #263954;
          border-radius: 10px;
        }

        .search-wrap input {
          width: 100%;
          padding: 12px 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: white;
          font-size: 13px;
        }

        .search-wrap input::placeholder {
          color: #788ba7;
        }

        .section-label {
          padding: 2px 20px 10px;
          color: #7187a6;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .contact-list {
          flex: 1;
          overflow-y: auto;
          padding-bottom: 8px;
        }

        .contact-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          border: 0;
          width: 100%;
          text-align: left;
          color: white;
          background: transparent;
          border-bottom: 1px solid rgba(46,63,88,.35);
        }

        .contact-row:hover,
        .contact-row.active {
          background: #1b2c46;
        }

        .contact-details {
          flex: 1;
          min-width: 0;
        }

        .contact-top {
          display: flex;
          justify-content: space-between;
          gap: 6px;
          align-items: center;
        }

        .contact-name {
          font-size: 13px;
          font-weight: 650;
        }

        .contact-time {
          font-size: 10px;
          color: #7186a2;
          white-space: nowrap;
        }

        .contact-message {
          margin-top: 6px;
          font-size: 11px;
          color: #8da0bb;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .unread {
          background: #2785e7;
          color: white;
          border-radius: 20px;
          padding: 3px 6px;
          font-size: 10px;
        }

        .online-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #36ce91;
          border: 1px solid #0e1b2d;
          margin-left: -21px;
          margin-top: 31px;
        }

        .bottom-nav {
          height: 67px;
          border-top: 1px solid #25334a;
          display: flex;
          background: #101c30;
        }

        .nav-item {
          flex: 1;
          border: 0;
          background: transparent;
          color: #8296b3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 10px;
        }

        .nav-item.active {
          color: #65aaff;
        }

        .nav-item.active svg {
          filter: drop-shadow(0 0 6px #2689ff);
        }

        .main-chat {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          background: rgba(8,15,28,.72);
        }

        .chat-header {
          height: 76px;
          padding: 0 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #25334a;
          background: rgba(15,25,43,.85);
        }

        .chat-person {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .chat-person strong {
          display: block;
          font-size: 14px;
        }

        .chat-person small {
          display: block;
          color: #52c79a;
          font-size: 11px;
          margin-top: 4px;
        }

        .chat-actions {
          display: flex;
          gap: 8px;
        }

        .messages {
          flex: 1;
          overflow-y: auto;
          padding: 26px 5%;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .date-chip {
          align-self: center;
          color: #8498b4;
          background: #18253a;
          padding: 6px 13px;
          border-radius: 20px;
          font-size: 10px;
          margin-bottom: 10px;
        }

        .message-row {
          display: flex;
        }

        .message-row.sent {
          justify-content: flex-end;
        }

        .bubble {
          max-width: min(68%, 470px);
          padding: 11px 14px 8px;
          border-radius: 13px;
          background: #192942;
          border: 1px solid #2a3c58;
          font-size: 13px;
          line-height: 1.55;
          color: #e8f0fc;
          overflow-wrap: anywhere;
        }

        .sent .bubble {
          background: linear-gradient(135deg,#155fae,#3155a5);
          border-color: #3678c5;
          border-bottom-right-radius: 4px;
        }

        .received .bubble {
          border-bottom-left-radius: 4px;
        }

        .message-time {
          display: flex;
          justify-content: flex-end;
          gap: 4px;
          color: #a9bdd7;
          font-size: 9px;
          margin-top: 5px;
        }

        .message-time svg {
          color: #7fc4ff;
        }

        .composer {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 15px 22px;
          border-top: 1px solid #25334a;
          background: rgba(15,25,43,.9);
        }

        .composer input {
          flex: 1;
          min-width: 0;
          padding: 13px 15px;
          border: 1px solid #2a3d59;
          outline: none;
          border-radius: 11px;
          color: white;
          background: #17253b;
          font-size: 13px;
        }

        .composer input:focus {
          border-color: #398ce9;
        }

        .send-btn {
          width: 43px;
          height: 43px;
          border: 0;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: white;
          background: linear-gradient(135deg,#1679d8,#6254df);
        }

        .send-btn:hover {
          filter: brightness(1.15);
        }

        .empty-chat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #8296b3;
          padding: 25px;
        }

        .empty-chat strong {
          color: #dce9fb;
          margin-top: 15px;
        }

        .empty-chat p {
          font-size: 12px;
          line-height: 1.7;
          max-width: 300px;
        }

        .back-button {
          display: none;
        }

        @media(max-width: 720px) {
          .lattice-app {
            padding: 0;
          }

          .chat-shell {
            border-radius: 0;
            border: 0;
          }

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
            margin-right: 5px;
          }

          .chat-header {
            padding: 0 12px;
          }

          .messages {
            padding: 20px 14px;
          }

          .composer {
            padding: 11px;
            gap: 6px;
          }

          .composer .icon-btn {
            padding: 6px;
          }

          .bubble {
            max-width: 85%;
          }
        }
      `}</style>

      <div className={`chat-shell ${showMobileChat ? 'mobile-chat-open' : ''}`}>

        {/* LEFT SIDEBAR */}
        <aside className="sidebar">

          <div className="side-header">

            <div className="brand">
              <div className="brand-mark">
                <MessageCircle size={19} />
              </div>
              LATTICE
            </div>

            {/* PROFILE MENU */}
            <div className="profile-wrap">

              <button
                className="profile-button"
                onClick={() => setProfileOpen(prev => !prev)}
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >
                <Avatar initial="G" color="#286dbb" />
              </button>

              {profileOpen && (
                <div className="profile-menu">

                  <div className="profile-info">
                    <Avatar initial="G" color="#286dbb" size={39} />

                    <div>
                      <strong>Gayathri</strong>
                      <small>My LATTICE account</small>
                    </div>
                  </div>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('My Profile')}
                  >
                    <User size={16} />
                    My Profile
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Settings')}
                  >
                    <Settings size={16} />
                    Settings
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Privacy')}
                  >
                    <Lock size={16} />
                    Privacy
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Security & Encryption')}
                  >
                    <Shield size={16} />
                    Security & Encryption
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Notifications')}
                  >
                    <Bell size={16} />
                    Notifications
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Appearance')}
                  >
                    <Palette size={16} />
                    Appearance
                  </button>

                  <button
                    className="menu-item"
                    onClick={() => openSettings('Help')}
                  >
                    <HelpCircle size={16} />
                    Help
                  </button>

                  <button
                    className="menu-item logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Log out
                  </button>

                </div>
              )}

            </div>
          </div>

          {/* SEARCH */}
          <div className="search-wrap">
            <Search size={17} color="#8296b3" />

            <input
              placeholder={
                activeTab === 'chats'
                  ? 'Search conversations...'
                  : 'Search contacts...'
              }
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="section-label">
            {activeTab === 'chats'
              ? 'Recent conversations'
              : 'Your contacts'}
          </div>

          {/* CONTACT LIST */}
          <div className="contact-list">

            {filteredContacts.map(contact => (
              <button
                key={contact.id}
                className={`contact-row ${
                  selected === contact.id ? 'active' : ''
                }`}
                onClick={() => openContact(contact.id)}
              >
                <Avatar
                  initial={contact.initial}
                  color={contact.color}
                />

                {contact.online && (
                  <span className="online-dot" />
                )}

                <div className="contact-details">

                  <div className="contact-top">
                    <span className="contact-name">
                      {contact.name}
                    </span>

                    <span className="contact-time">
                      {contact.time}
                    </span>
                  </div>

                  <div className="contact-top">
                    <span className="contact-message">
                      {activeTab === 'chats'
                        ? contact.message
                        : contact.online
                          ? 'Online'
                          : 'Offline'}
                    </span>

                    {activeTab === 'chats' && contact.unread > 0 && (
                      <span className="unread">
                        {contact.unread}
                      </span>
                    )}
                  </div>

                </div>
              </button>
            ))}

            {filteredContacts.length === 0 && (
              <p style={{
                padding: 20,
                color: '#8296b3',
                fontSize: 12
              }}>
                No contacts found.
              </p>
            )}

          </div>

          {/* BOTTOM NAVIGATION */}
          <nav className="bottom-nav">

            <button
              className={`nav-item ${
                activeTab === 'chats' ? 'active' : ''
              }`}
              onClick={() => setActiveTab('chats')}
            >
              <MessageCircle size={20} />
              Chats
            </button>

            <button
              className={`nav-item ${
                activeTab === 'contacts' ? 'active' : ''
              }`}
              onClick={() => setActiveTab('contacts')}
            >
              <Users size={20} />
              Contacts
            </button>

          </nav>

        </aside>

        {/* MAIN CHAT AREA */}
        <main className="main-chat">

          {currentContact ? (
            <>

              {/* CHAT HEADER */}
              <header className="chat-header">

                <div className="chat-person">

                  <button
                    className="icon-btn back-button"
                    onClick={() => setShowMobileChat(false)}
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <Avatar
                    initial={currentContact.initial}
                    color={currentContact.color}
                    size={43}
                  />

                  <div>
                    <strong>{currentContact.name}</strong>

                    <small>
                      {currentContact.online ? 'Online' : 'Offline'}
                    </small>
                  </div>

                </div>

                <div className="chat-actions">

                  <button
                    className="icon-btn"
                    title="Voice call"
                    onClick={() => alert('Voice calling will be added later.')}
                  >
                    <Phone size={18} />
                  </button>

                  <button
                    className="icon-btn"
                    title="Video call"
                    onClick={() => alert('Video calling will be added later.')}
                  >
                    <Video size={19} />
                  </button>

                  <button
                    className="icon-btn"
                    title="More options"
                    onClick={() => alert('More chat options will be added later.')}
                  >
                    <MoreVertical size={19} />
                  </button>

                </div>

              </header>

              {/* MESSAGES */}
              <section className="messages">

                <div className="date-chip">
                  Today
                </div>

                {(messages[selected] || []).map(msg => (
                  <div
                    key={msg.id}
                    className={`message-row ${
                      msg.sent ? 'sent' : 'received'
                    }`}
                  >
                    <div className="bubble">

                      {msg.text}

                      <div className="message-time">
                        {msg.time}

                        {msg.sent && <Check size={12} />}
                      </div>

                    </div>
                  </div>
                ))}

                <div ref={messageEndRef} />

              </section>

              {/* MESSAGE COMPOSER */}
              <form className="composer" onSubmit={sendMessage}>

                <button
                  type="button"
                  className="icon-btn"
                  title="Emoji"
                  onClick={() => setMessage(prev => prev + '😊')}
                >
                  <Smile size={21} />
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  title="Attachment"
                  onClick={() => alert('File attachments will be connected later.')}
                >
                  <Paperclip size={20} />
                </button>

                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Type a message..."
                />

                <button
                  className="send-btn"
                  type="submit"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>

              </form>

            </>
          ) : (

            <div className="empty-chat">
              <MessageCircle size={42} />
              <strong>Select a conversation</strong>

              <p>
                Choose a contact to start chatting securely with LATTICE.
              </p>
            </div>

          )}

        </main>

      </div>
    </div>
  )
}
