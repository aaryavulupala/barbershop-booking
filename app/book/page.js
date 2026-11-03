'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import FlowShell from '@/app/components/FlowShell'

export default function PickService() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchServices() {
      const { data, error } = await supabase.from('services').select('*')
      if (error) console.error(error)
      else setServices(data)
      setLoading(false)
    }
    fetchServices()
  }, [])

  function handleSelect(service) {
    localStorage.setItem('selectedService', JSON.stringify(service))
    router.push('/book/barber')
  }

  return (
    <FlowShell step={1}>
      <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Step 1 of 4</p>
      <h1 className="page-title">Choose a service</h1>
      <p className="sub" style={{ marginBottom: '2rem' }}>Select the service you&apos;d like to book.</p>

      {loading ? (
        <div className="option-list">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton" style={{ height: '76px' }} />)}
        </div>
      ) : (
        <div className="option-list stagger">
          {services.map((service) => (
            <button key={service.id} onClick={() => handleSelect(service)} className="option">
              <div>
                <p className="option-title">{service.name}</p>
                <p className="option-sub">{service.duration_minutes} min</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <span className="price" style={{ fontSize: '1.3rem' }}>${service.price}</span>
                <span className="arrow">→</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </FlowShell>
  )
}
