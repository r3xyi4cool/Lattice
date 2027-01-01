import {
  ArrowLeft,
  Bell,
  CircleHelp,
  LogOut,
  Palette,
  Settings,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function ProfileLayout({ title, subtitle, children }) {
  const navigate = useNavigate()

  const logout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      navigate('/login')
    }
  }

  return (
    <div className="profile-page">
      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #080d19;
          font-family: Inter, Arial, sans-serif;
          color: #edf4ff;
        }

        .profile-page {
          min-height: 100vh;
          padding: 25px;
          background: #080d19;
          color: #edf4ff;
        }

        .profile-container {
          max-width: 1150px;
          margin: auto;
        }

        .profile-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .brand {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 0;
          background: transparent;
          color: #91a9c9;
          cursor: pointer;
        }

        .profile-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          min-height: 650px;
          border: 1px solid #263750;
          border-radius: 17px;
          overflow: hidden;
          background: #0e192b;
        }

        .sidebar {
          padding: 22px 14px;
          background: #101d31;
          border-right: 1px solid #263750;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 9px 22px;
          border-bottom: 1px solid #293a53;
          margin-bottom: 17px;
        }

        .avatar {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: linear-gradient(135deg,#1679d8,#6654dc);
          display: grid;
          place-items: center;
          font-size: 19px;
          font-weight: bold;
          overflow: hidden;
        }

        .user-info strong {
          display: block;
          font-size: 13px;
        }

        .user-info small {
          color: #8298b7;
          font-size: 11px;
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .nav-menu a {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 9px;
          color: #a6b7d0;
          text-decoration: none;
          font-size: 12px;
        }

        .nav-menu a:hover,
        .nav-menu a.active {
          background: #193b65;
          color: #79baff;
        }

        .logout-btn {
          width: 100%;
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 14px 12px;
          margin-top: 20px;
          border: 0;
          border-top: 1px solid #293a53;
          background: transparent;
          color: #ff8888;
          cursor: pointer;
        }

        .content {
          padding: 34px;
          min-width: 0;
        }

        .heading {
          padding-bottom: 23px;
          border-bottom: 1px solid #293a53;
          margin-bottom: 25px;
        }

        .heading h1 {
          margin: 0 0 8px;
          font-size: 24px;
        }

        .heading p {
          margin: 0;
          color: #8da2c0;
          font-size: 12px;
          line-height: 1.6;
        }

        .profile-card {
          padding: 23px;
          border: 1px solid #2a3d59;
          border-radius: 13px;
          background: #132139;
          margin-bottom: 18px;
        }

        .profile-card h3 {
          margin: 0 0 8px;
          font-size: 14px;
        }

        .profile-card p {
          color: #91a5c2;
          font-size: 12px;
          line-height: 1.7;
        }

        .profile-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 14px 0;
          border-top: 1px solid #263750;
        }

        .profile-row:first-of-type {
          border-top: 0;
        }

        .profile-row strong {
          display: block;
          font-size: 13px;
          margin-bottom: 4px;
        }

        .profile-row small {
          display: block;
          color: #8da2c0;
          font-size: 11px;
        }

        .profile-label {
          display: block;
          color: #9eb0ca;
          font-size: 11px;
          margin: 14px 0 7px;
        }

        .profile-input {
          width: 100%;
          padding: 11px 13px;
          border-radius: 8px;
          border: 1px solid #304461;
          outline: none;
          background: #0c1729;
          color: white;
          font-size: 12px;
        }

        .profile-input:focus {
          border-color: #398ce9;
        }

        .profile-button {
          padding: 8px 14px;
          border: 0;
          border-radius: 8px;
          background: linear-gradient(135deg,#1679d8,#6254df);
          color: white;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .profile-button:hover {
          filter: brightness(1.15);
        }

        .profile-status {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 999px;
          background: #193b65;
          color: #79baff;
          font-size: 11px;
          white-space: nowrap;
        }

        .profile-muted {
          color: #8298b7;
          font-size: 12px;
          white-space: nowrap;
        }

        @media(max-width:750px) {
          .profile-page { padding: 12px; }
          .profile-grid { grid-template-columns: 1fr; }
          .sidebar {
            border-right: 0;
            border-bottom: 1px solid #263750;
          }
          .nav-menu {
            flex-direction: row;
            overflow-x: auto;
          }
          .nav-menu a { white-space: nowrap; }
          .nav-menu a span { display: none; }
          .content { padding: 22px 16px; }
          .heading h1 { font-size: 21px; }
          .profile-row { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="profile-container">
        <div className="profile-top">
          <div className="brand">LATTICE</div>

          <button className="back-btn" onClick={() => navigate('/chat')}>
            <ArrowLeft size={16} />
            Back to Chats
          </button>
        </div>

        <div className="profile-grid">
          <aside className="sidebar">
            <div className="user-info">
              <div className="avatar">G</div>

              <div>
                <strong>Gayathri</strong>
                <small>My LATTICE account</small>
              </div>
            </div>

            <nav className="nav-menu">
              <NavLink to="/profile" end>
                <UserRound size={17} />
                <span>My Profile</span>
              </NavLink>

              <NavLink to="/profile/settings">
                <Settings size={17} />
                <span>Settings</span>
              </NavLink>

              <NavLink to="/profile/security">
                <ShieldCheck size={17} />
                <span>Security & Encryption</span>
              </NavLink>

              <NavLink to="/profile/notifications">
                <Bell size={17} />
                <span>Notifications</span>
              </NavLink>

              <NavLink to="/profile/appearance">
                <Palette size={17} />
                <span>Appearance</span>
              </NavLink>

              <NavLink to="/profile/help">
                <CircleHelp size={17} />
                <span>Help</span>
              </NavLink>
            </nav>

            <button className="logout-btn" onClick={logout}>
              <LogOut size={17} />
              Logout
            </button>
          </aside>

          <main className="content">
            <div className="heading">
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>

            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
