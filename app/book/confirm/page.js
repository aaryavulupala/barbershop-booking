'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AddToCalendar from '@/app/components/AddToCalendar'
import FlowShell, { Loading, Check } from '@/app/components/FlowShell'

export default function Confirm() {
  const [service, setService] = useState(null)
  const [barber, setBarber] = useState(null)
  const [slot, setSlot] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [bookedAppointment, setBookedAppointment] = useState(null)
  const router = useRouter()

  useEffect(() => {
    setService(JSON.parse(localStorage.getItem('selectedService')))
    setBarber(JSON.parse(localStorage.getItem('selectedBarber')))
    setSlot(JSON.parse(localStorage.getItem('selectedSlot')))
    const quizPick = localStorage.getItem('styleQuizPick')
    if (quizPick) setNotes(`Style quiz pick: ${quizPick}`)
  }, [])

  function formatTime(time) {
    const [hour, minute] = time.slice(0, 5).split(':')
    const h = parseInt(hour)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    return `${h12}:${minute} ${ampm}`
  }

  const bookingPayload = () => ({
    date: slot.slot_date,
    startTime: slot.start_time.slice(0, 5),
    serviceId: service.id,
    barberId: barber.id,
    customerName: name,
    customerEmail: email,
    notes: notes || '',
  })

  // Posts to a booking endpoint; sends the customer back to pick another time if it was just taken.
  async function submit(endpoint) {
    if (!name || !email) return alert('Please fill in your name and email')
    setLoading(true)
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bookingPayload()) })
      const data = await res.json()
      if (!res.ok) {
        alert(data.error || 'Something went wrong, please try again')
        if (res.status === 409) router.push('/book/slot')
        setLoading(false)
        return null
      }
      return data
    } catch {
      alert('Something went wrong, please try again')
      setLoading(false)
      return null
    }
  }

  async function handlePayNow() {
    const data = await submit('/api/checkout')
    if (data?.url) window.location.href = data.url
  }

  async function handleConfirm() {
    const data = await submit('/api/book')
    if (!data) return

    ;['selectedService', 'selectedBarber', 'selectedSlot', 'styleQuizPick'].forEach((k) => localStorage.removeItem(k))
    setBookedAppointment(data.appointment)
    setDone(true)
    setLoading(false)
  }

  if (done) {
    return (
      <main className="center-screen page-in">
        <Check />
        <h1 className="page-title">You&apos;re booked!</h1>
        <p className="sub" style={{ marginBottom: '2.5rem' }}>Check your email for confirmation. See you soon.</p>
        <AddToCalendar appointment={bookedAppointment} />
        <button onClick={() => router.push('/')} className="btn btn-primary">Back to home</button>
      </main>
    )
  }

  if (!service || !barber || !slot) return <Loading />

  return (
    <FlowShell step={4}>
      <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Step 4 of 4</p>
      <h1 className="page-title">Confirm your booking</h1>
      <p className="sub" style={{ marginBottom: '2rem' }}>Review your details and confirm.</p>

      {/* Summary */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: '1.75rem' }}>
        {[
          { label: 'Service', value: service.name },
          { label: 'Barber', value: barber.name },
          { label: 'Date', value: new Date(slot.slot_date + 'T00:00:00').toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' }) },
          { label: 'Time', value: formatTime(slot.start_time) },
          { label: 'Total', value: `$${service.price}` },
        ].map((row, i, arr) => (
          <div key={row.label} className="summary-row">
            <span className="sub">{row.label}</span>
            <span style={i === arr.length - 1 ? { fontFamily: 'var(--font-display)', fontSize: '1.4rem' } : { fontWeight: 500, fontSize: '0.92rem' }}>{row.value}</span>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="field" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginBottom: '1.75rem' }}>
        <div>
          <label htmlFor="name">Full name</label>
          <input id="name" className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
        </div>
        <div>
          <label htmlFor="notes">Notes <span style={{ color: 'var(--muted)', fontWeight: 400 }}>(optional — any details for your barber)</span></label>
          <textarea id="notes" className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. I want a skin fade with a hard part..." rows={3} style={{ resize: 'vertical' }} />
        </div>
      </div>

      <button onClick={handlePayNow} disabled={loading} className="btn btn-stripe btn-block" style={{ opacity: loading ? 0.6 : 1, marginBottom: '0.75rem' }}>
        {loading ? 'Redirecting to Stripe...' : (
          <>
            <img src="/images/stripe-logo-white.png" alt="Stripe" style={{ height: '18px', objectFit: 'contain' }} />
            <span>Pay now with Stripe — ${service?.price}</span>
          </>
        )}
      </button>

      <button onClick={handleConfirm} disabled={loading} className="btn btn-ghost btn-block" style={{ opacity: loading ? 0.6 : 1 }}>
        {loading ? 'Booking...' : 'Reserve now, pay at appointment'}
      </button>

      <button onClick={() => router.back()} className="btn-link" style={{ marginTop: '1.75rem' }}>← Back</button>
    </FlowShell>
  )
}
