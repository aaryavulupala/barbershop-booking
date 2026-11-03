'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin() {
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }

    router.push('/admin')
  }

  return (
    <main className="center-screen" style={{ background: 'radial-gradient(60% 50% at 50% 0%, var(--brass-soft), transparent 70%)' }}>
      <button onClick={() => router.push('/')} className="back-pill">← Home</button>

      <div className="card card-pad page-in" style={{ width: '100%', maxWidth: '400px', padding: '2.25rem', textAlign: 'left', boxShadow: 'var(--shadow-lg)' }}>
        <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>Aarya Cuts admin</p>
        <h1 className="page-title" style={{ fontSize: '1.9rem', marginBottom: '1.75rem' }}>Barber login</h1>

        <div className="field" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
          </div>

          {error && <p style={{ fontSize: '0.85rem', color: 'var(--danger)' }}>{error}</p>}

          <button onClick={handleLogin} disabled={loading} className="btn btn-primary btn-block">
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </div>
      </div>
    </main>
  )
}
