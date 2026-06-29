import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function PrivateRoute({ children }) {
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login', { replace: true })
    } else {
      setStatus('authorized')
    }
  }, [])

  if (status === 'loading') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '12px',
        background: '#F8FAFC'
      }}>
        <div style={{ color: '#1E40AF', fontSize: '16px', fontWeight: '600' }}>
          Maa Karma Boys Hostel
        </div>
        <div style={{ color: '#94A3B8', fontSize: '13px' }}>
          Loading your portal...
        </div>
      </div>
    )
  }

  return children
}
