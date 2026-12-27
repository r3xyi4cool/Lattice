
import { useState } from 'react'
import {
  ChevronDown,
  MessageCircle,
  Mail,
  ShieldQuestion
} from 'lucide-react'

import ProfileLayout from './ProfileLayout'

const faqs = [
  {
    question: 'What is LATTICE?',
    answer:
      'LATTICE is a secure chat application project designed with a focus on post-quantum cryptography.'
  },
  {
    question: 'What is post-quantum cryptography?',
    answer:
      'It refers to cryptographic methods designed to remain secure against attacks from both classical and sufficiently capable quantum computers.'
  },
  {
    question: 'Are my messages encrypted right now?',
    answer:
      'The current frontend is a demonstration. Real message encryption will only be available after the backend cryptographic implementation is completed and verified.'
  },
  {
    question: 'How do I update my profile?',
    answer:
      'Open your profile icon, select My Profile, edit your information and select Save Changes.'
  },
  {
    question: 'How do I manage notifications?',
    answer:
      'Open your profile menu and select Notifications to change your notification preferences.'
  }
]

export default function Help() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <ProfileLayout
      title="Help & Support"
      subtitle="Find answers and learn more about using LATTICE."
    >
      <div className="profile-card">
        <h3>
          <ShieldQuestion
            size={18}
            style={{ verticalAlign: 'middle', marginRight: 8 }}
          />
          Frequently Asked Questions
        </h3>

        {faqs.map((faq, index) => (
          <div
            className="profile-row"
            key={faq.question}
            style={{ display: 'block' }}
          >
            <button
              onClick={() =>
                setOpenFaq(openFaq === index ? -1 : index)
              }
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                border: 0,
                background: 'transparent',
                color: '#edf4ff',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: 12,
                padding: '4px 0'
              }}
            >
              {faq.question}

              <ChevronDown
                size={16}
                style={{
                  transform:
                    openFaq === index ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              />
            </button>

            {openFaq === index && (
              <p style={{ marginBottom: 3 }}>
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="profile-card">
        <h3>Contact Support</h3>

        <p>
          Need more help? You can add a support contact or feedback
          form here when the backend is ready.
        </p>

        <div className="profile-row">
          <div>
            <strong>
              <Mail
                size={16}
                style={{ verticalAlign: 'middle', marginRight: 8 }}
              />
              Email Support
            </strong>

            <small>
              Support email integration – coming soon.
            </small>
          </div>
        </div>

        <div className="profile-row">
          <div>
            <strong>
              <MessageCircle
                size={16}
                style={{ verticalAlign: 'middle', marginRight: 8 }}
              />
              Feedback
            </strong>

            <small>
              Share suggestions about LATTICE.
            </small>
          </div>

          <button
            className="profile-button"
            onClick={() => alert('Feedback form will be added later.')}
          >
            Feedback
          </button>
        </div>
      </div>

      <p className="profile-muted">
        LATTICE · Communication Beyond Quantum Boundaries
      </p>
    </ProfileLayout>
  )
}
