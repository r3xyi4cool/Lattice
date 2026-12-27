
import { useState } from 'react'
import { Moon, Sun, Palette, MessageCircle } from 'lucide-react'
import ProfileLayout from './Profilelayout'

export default function Appearance() {
  const [theme, setTheme] = useState('Dark')
  const [accent, setAccent] = useState('Blue')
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
          {['Dark', 'Light'].map(item => (
            <button
              key={item}
              onClick={() => setTheme(item)}
              style={{
                flex: 1,
                padding: 20,
                borderRadius: 10,
                border: theme === item ? '2px solid #398ce9' : '1px solid #304461',
                background: item === 'Dark' ? '#080d19' : '#e9eff8',
                color: item === 'Dark' ? 'white' : '#15243a',
                cursor: 'pointer'
              }}
            >
              {item === 'Dark' ? <Moon size={23} /> : <Sun size={23} />}
              <div style={{ marginTop: 9, fontSize: 12 }}>{item}</div>
              {theme === item && <small>Selected</small>}
            </button>
          ))}
        </div>
      </div>

      <div className="profile-card">
        <h3>Accent Color</h3>
        <p>Select your preferred accent color.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 15 }}>
          {[
            { name: 'Blue', color: '#398ce9' },
            { name: 'Purple', color: '#8b5cf6' },
            { name: 'Green', color: '#22c55e' },
            { name: 'Pink', color: '#ec4899' }
          ].map(item => (
            <button
              key={item.name}
              onClick={() => setAccent(item.name)}
              title={item.name}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: item.color,
                border: accent === item.name ? '3px solid white' : '3px solid transparent',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
        <p>Selected: {accent}</p>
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
        These appearance selections are currently demo-only and are not yet applied globally to the chat interface.
      </p>
    </ProfileLayout>
  )
}
