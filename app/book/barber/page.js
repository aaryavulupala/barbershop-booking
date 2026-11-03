'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import FlowShell from '@/app/components/FlowShell'

export default function PickBarber() {
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchBarbers() {
      const { data, error } = await supabase.from('barbers').select('*')
      if (error) console.error(error)
      else setBarbers(data)
      setLoading(false)
    }
    fetchBarbers()
  }, [])

  function handleSelect(barber) {
    localStorage.setItem('selectedBarber', JSON.stringify(barber))
    router.push('/book/slot')
  }

  return (
    <FlowShell step={2}>
      <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Step 2 of 4</p>
      <h1 className="page-title">Choose a barber</h1>
      <p className="sub" style={{ marginBottom: '2rem' }}>Pick who you&apos;d like to cut your hair.</p>

      {loading ? (
        <div className="option-list">
          {[0, 1].map((i) => <div key={i} className="skeleton" style={{ height: '84px' }} />)}
        </div>
      ) : (
        <div className="option-list stagger">
          {barbers.map((barber) => (
            <button key={barber.id} onClick={() => handleSelect(barber)} className="option">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="initial">{barber.name.charAt(0)}</div>
                <div>
                  <p className="option-title">{barber.name}</p>
                  <p className="option-sub">{barber.bio}</p>
                </div>
              </div>
              <span className="arrow">→</span>
            </button>
          ))}
        </div>
      )}

      <button onClick={() => router.back()} className="btn-link" style={{ marginTop: '1.75rem' }}>← Back</button>
    </FlowShell>
  )
}
