
import { useState } from 'react'
import { Bell, MessageCircle, Phone, Volume2 } from 'lucide-react'
import ProfileLayout from './Profilelayout'

export default function Notifications() {
  const [messages, setMessages] = useState(true)
  const [calls, setCalls] = useState(true)
  const [sounds, setSounds] = useState(true)
  const [previews, setPreviews] = useState(true)

  const options = [
    {
      title: 'Message Notifications',
      desc: 'Receive notifications when someone messages you.',
      value: messages,
      setValue: setMessages,
      icon: MessageCircle
    },
    {
      title: 'Call Notifications',
      desc: 'Receive notifications for incoming calls.',
      value: calls,
      setValue: setCalls,
      icon: Phone
    },
    {
      title: 'Notification Sounds',
      desc: 'Play a sound when a notification arrives.',
      value: sounds,
      setValue: setSounds,
      icon: Volume2
    },
    {
      title: 'Message Previews',
      desc: 'Show message content in notifications.',
      value: previews,
      setValue: setPreviews,
      icon: Bell
    }
  ]

  return (
    <ProfileLayout
      title="Notifications"
      subtitle="Control how LATTICE notifies you about messages and activity."
    >
      <div className="profile-card">
        <h3>Notification Preferences</h3>

        {options.map(option => {
          const Icon = option.icon
          return (
            <div className="profile-row" key={option.title}>
              <div>
                <strong><Icon size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> {option.title}</strong>
                <small>{option.desc}</small>
              </div>
              <input
                type="checkbox"
                checked={option.value}
                onChange={e => option.setValue(e.target.checked)}
              />
            </div>
          )
        })}
      </div>

      <div className="profile-card">
        <h3>Notification Status</h3>
        <p>These preferences currently work only within this demo page. They are not yet connected to browser notifications or your account database.</p>
      </div>
    </ProfileLayout>
  )
}
