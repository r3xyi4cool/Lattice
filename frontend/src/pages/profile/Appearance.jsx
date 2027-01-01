import { useState } from 'react'
import { Moon, Sun, Palette, MessageCircle } from 'lucide-react'
import ProfileLayout from './ProfileLayout'
import { useTheme } from '../../context/ThemeContext'

export default function Appearance() {
  const { theme, setTheme } = useTheme()
  const [wallpaper, setWallpaper] = useState('Default')

  return (
    <ProfileLayout
      title="Appearance"
      subtitle="Personalize the way LATTICE looks on your device."
    >
      <div className="profile-card">
        <h3><Palette size={17} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Theme</h3>
        <p>Choose your preferred application theme.</p>

        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          {[
            { id: 'dark', label: 'Dark' },
            { id: 'light', label: 'Light' }
          ].map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id)}
              style={{
                flex: 1,
                padding: 20,
                borderRadius: 10,
                border: theme === item.id ? '2px solid #398ce9' : '1px solid #304461',
                background: item.id === 'dark' ? '#080d19' : '#e9eff8',
                color: item.id === 'dark' ? 'white' : '#15243a',
                cursor: 'pointer'
              }}
            >
              {item.id === 'dark' ? <Moon size={23} /> : <Sun size={23} />}
              <div style={{ marginTop: 9, fontSize: 12 }}>{item.label}</div>
              {theme === item.id && <small>Selected</small>}
            </button>
          ))}
        </div>
      </div>

      <div className="profile-card">
        <h3><MessageCircle size={17} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Chat Wallpaper</h3>
        <label className="profile-label">Choose wallpaper</label>
        <select className="profile-input" value={wallpaper} onChange={e => setWallpaper(e.target.value)}>
          <option>Default</option>
          <option>Midnight Blue</option>
          <option>Abstract Gradient</option>
          <option>Minimal</option>
        </select>
      </div>

      <p className="profile-muted">
        Theme changes apply across LATTICE and are saved in your browser. Chat wallpaper is currently demo-only.
      </p>
    </ProfileLayout>
  )
}
