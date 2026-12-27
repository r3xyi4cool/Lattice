
import { useState } from 'react'
import { Camera, UserRound, ArrowLeft, Settings, ShieldCheck, Bell, Palette, CircleHelp, LogOut, Save } from 'lucide-react'
import { useNavigate, NavLink } from 'react-router-dom'

export default function MyProfile() {
  const navigate = useNavigate()

  const [name, setName] = useState('Gayathri')
  const [about, setAbout] = useState('Communication Beyond Quantum Boundaries')
  const [email, setEmail] = useState('gayathri@example.com')
  const [photo, setPhoto] = useState(null)

  const saveProfile = (e) => {
    e.preventDefault()
    alert('Profile updated successfully in this demo!')
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPhoto(URL.createObjectURL(file))
    }
  }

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

        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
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

        .card {
          padding: 23px;
          border: 1px solid #2a3d59;
          border-radius: 13px;
          background: #132139;
          margin-bottom: 18px;
        }

        .card h3 {
          margin: 0 0 8px;
          font-size: 14px;
        }

        .card p {
          color: #91a5c2;
          font-size: 12px;
          line-height: 1.7;
        }

        .photo-section {
          text-align: center;
        }

        .large-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: linear-gradient(135deg,#1679d8,#6654dc);
          margin: 0 auto 15px;
          display: grid;
          place-items: center;
          overflow: hidden;
          font-size: 38px;
          font-weight: bold;
        }

        .large-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .photo-input {
          display: none;
        }

        .photo-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #287ed1;
          color: white;
          padding: 11px 17px;
          border-radius: 8px;
          font-size: 12px;
          cursor: pointer;
        }

        .form-label {
          display: block;
          color: #9eb0ca;
          font-size: 11px;
          margin: 17px 0 7px;
        }

        .form-input {
          width: 100%;
          padding: 13px;
          border-radius: 8px;
          border: 1px solid #304461;
          outline: none;
          background: #0c1729;
          color: white;
          font-size: 12px;
        }

        .form-input:focus {
          border-color: #398ce9;
        }

        .save-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          padding: 12px 20px;
          border: 0;
          border-radius: 8px;
          background: linear-gradient(135deg,#1679d8,#6254df);
          color: white;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .save-btn:hover {
          filter: brightness(1.15);
        }

        .lattice-id {
          font-size: 14px;
          letter-spacing: 1px;
          color: #70b5ff;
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
              <div className="avatar">
                {photo ? <img src={photo} alt="Profile" /> : 'G'}
              </div>

              <div>
                <strong>{name}</strong>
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
              <h1>My Profile</h1>
              <p>
                Manage your personal information and how others see you on LATTICE.
              </p>
            </div>

            <div className="card photo-section">

              <div className="large-avatar">
                {photo ? <img src={photo} alt="Profile" /> : 'G'}
              </div>

              <h3>Your Profile Photo</h3>
              <p>Choose a photo that represents you.</p>

              <label className="photo-btn">
                <Camera size={15} />
                Change Photo

                <input
                  className="photo-input"
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                />
              </label>

            </div>

            <form className="card" onSubmit={saveProfile}>

              <h3>Personal Information</h3>

              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />

              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <label className="form-label">About</label>
              <input
                className="form-input"
                type="text"
                value={about}
                onChange={e => setAbout(e.target.value)}
              />

              <button className="save-btn" type="submit">
                <Save size={16} />
                Save Changes
              </button>

            </form>

            <div className="card">
              <h3>
                <UserRound
                  size={16}
                  style={{ verticalAlign: 'middle', marginRight: 7 }}
                />
                LATTICE ID
              </h3>

              <p>Your unique account identifier</p>

              <strong className="lattice-id">
                GAYA2026-DEMO
              </strong>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}
