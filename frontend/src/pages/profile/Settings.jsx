
import { useState } from 'react'
import { Globe, Lock, Smartphone } from 'lucide-react'
import ProfileLayout from './Profilelayout'

export default function Settings() {
  const [language, setLanguage] = useState('English')
  const [autoDownload, setAutoDownload] = useState(false)
  const [enterKey, setEnterKey] = useState(true)

  return (
    <ProfileLayout
      title="Settings"
      subtitle="Manage your LATTICE account preferences."
    >
      <div className="profile-card">
        <h3>General Preferences</h3>

        <div className="profile-row">
          <div>
            <strong><Globe size={15} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Language</strong>
            <small>Choose your preferred language.</small>
          </div>
          <select className="profile-input" style={{ width: 130 }} value={language} onChange={e => setLanguage(e.target.value)}>
            <option>English</option>
            <option>Hindi</option>
            <option>Malayalam</option>
          </select>
        </div>

        <div className="profile-row">
          <div>
            <strong>Auto-download media</strong>
            <small>Automatically download shared files.</small>
          </div>
          <input type="checkbox" checked={autoDownload} onChange={e => setAutoDownload(e.target.checked)} />
        </div>

        <div className="profile-row">
          <div>
            <strong>Enter to send</strong>
            <small>Press Enter to send a message.</small>
          </div>
          <input type="checkbox" checked={enterKey} onChange={e => setEnterKey(e.target.checked)} />
        </div>
      </div>

      <div className="profile-card">
        <h3><Smartphone size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Account Management</h3>
        <div className="profile-row">
          <div>
            <strong>Connected Devices</strong>
            <small>Manage devices using your account.</small>
          </div>
          <span className="profile-muted">Coming soon</span>
        </div>
        <div className="profile-row">
          <div>
            <strong><Lock size={15} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Account Information</strong>
            <small>Manage your account details.</small>
          </div>
          <span className="profile-muted">Demo</span>
        </div>
      </div>
    </ProfileLayout>
  )
}
