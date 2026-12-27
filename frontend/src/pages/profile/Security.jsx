
import { ShieldCheck, Lock, KeyRound, Laptop, Fingerprint } from 'lucide-react'
import ProfileLayout from './Profilelayout'

export default function Security() {
  return (
    <ProfileLayout
      title="Security & Encryption"
      subtitle="Understand and manage the security features planned for your LATTICE account."
    >
      <div className="profile-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <ShieldCheck size={35} color="#4ba4ff" />
          <div>
            <h3>Security Overview</h3>
            <span className="profile-status">Demo interface – backend not connected</span>
          </div>
        </div>
        <p>Security features will be activated after the cryptographic backend is implemented and tested.</p>
      </div>

      <div className="profile-card">
        <div className="profile-row">
          <div>
            <strong><Lock size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> End-to-End Encryption</strong>
            <small>Protect messages between communicating users.</small>
          </div>
          <span className="profile-status">Not active</span>
        </div>

        <div className="profile-row">
          <div>
            <strong><KeyRound size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Post-Quantum Key Exchange</strong>
            <small>Planned ML-KEM-768 key establishment.</small>
          </div>
          <span className="profile-status">Planned</span>
        </div>

        <div className="profile-row">
          <div>
            <strong><Fingerprint size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Identity Verification</strong>
            <small>Verify the identity of your contacts.</small>
          </div>
          <span className="profile-status">Planned</span>
        </div>

        <div className="profile-row">
          <div>
            <strong><Laptop size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} /> Active Sessions</strong>
            <small>View devices connected to your account.</small>
          </div>
          <span className="profile-muted">Coming soon</span>
        </div>
      </div>

      <div className="profile-card">
        <h3>About LATTICE Encryption</h3>
        <p>
          LATTICE is designed around post-quantum security.
          The planned architecture uses ML-KEM-768 for key establishment
          and AES-256-GCM for authenticated message encryption.
          These features must be implemented and verified before messages
          can be described as encrypted by this system.
        </p>
      </div>
    </ProfileLayout>
  )
}
