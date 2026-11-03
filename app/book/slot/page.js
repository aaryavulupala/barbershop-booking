'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import FlowShell, { Loading } from '@/app/components/FlowShell'

export default function PickSlot() {
  const [days_, setDays] = useState({})
  const [loadError, setLoadError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [barber, setBarber] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedSlot, setSelectedSlot] = useState(null)
  const router = useRouter()

  const allTimes = []
  for (let hour = 9; hour < 20; hour++) {
    allTimes.push(`${String(hour).padStart(2, '0')}:00`)
    allTimes.push(`${String(hour).padStart(2, '0')}:30`)
  }

  useEffect(() => {
    const savedBarber = JSON.parse(localStorage.getItem('selectedBarber'))
    const savedService = JSON.parse(localStorage.getItem('selectedService'))
    if (!savedBarber || !savedService) { router.push('/book'); return }
    setBarber(savedBarber)
    async function fetchAvailability() {
      try {
        const res = await fetch(`/api/availability?serviceId=${savedService.id}`)
        const data = await res.json()
        if (!res.ok) setLoadError(data.error || 'Could not load availability.')
        else setDays(data.days)
      } catch {
        setLoadError('Could not load availability.')
      }
      setLoading(false)
    }
    fetchAvailability()
  }, [])

  const availableDates = Object.keys(days_).filter((d) => days_[d].length > 0)

  function isAvailable(time) {
    return Boolean(days_[selectedDate]?.includes(time))
  }

  function formatTime(time) {
    const [hour, minute] = time.split(':')
    const h = parseInt(hour)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    return `${h12}:${minute} ${ampm}`
  }

  function formatDate(day) {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })
  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let i = 1; i <= daysInMonth; i++) days.push(i)

  function handleSelectSlot(time) {
    const slot = { slot_date: selectedDate, start_time: time }
    setSelectedSlot(slot)
    localStorage.setItem('selectedSlot', JSON.stringify(slot))
  }

  if (loading) return <Loading />

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <FlowShell step={3}>
      <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Step 3 of 4</p>
      <h1 className="page-title">Choose a date &amp; time</h1>
      <p className="sub" style={{ marginBottom: '2rem' }}>Pick an available date then select a time. Times are Eastern.</p>
      {loadError && <p style={{ fontSize: '0.85rem', color: 'var(--danger)', marginBottom: '1.5rem' }}>{loadError}</p>}

      {/* Calendar */}
      <div className="card card-pad" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <button onClick={() => setCurrentMonth(new Date(year, month - 1))} className="cal-nav" aria-label="Previous month">←</button>
          <span className="font-display" style={{ fontSize: '1.15rem' }}>{monthName}</span>
          <button onClick={() => setCurrentMonth(new Date(year, month + 1))} className="cal-nav" aria-label="Next month">→</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '0.5rem' }}>
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d} style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.08em', padding: '0.25rem 0' }}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px' }}>
          {days.map((day, i) => {
            if (!day) return <div key={i} />
            const dateStr = formatDate(day)
            const hasSlots = availableDates.includes(dateStr)
            return (
              <button
                key={i}
                onClick={() => { if (hasSlots) { setSelectedDate(dateStr); setSelectedSlot(null) } }}
                disabled={!hasSlots}
                className="cal-day"
                data-selected={selectedDate === dateStr}
                data-today={dateStr === todayStr && selectedDate !== dateStr}
              >
                {day}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate ? (
        <div key={selectedDate} className="page-in">
          <p className="font-display" style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <div className="slots">
            {allTimes.map((time) => (
              <button
                key={time}
                disabled={!isAvailable(time)}
                onClick={() => handleSelectSlot(time)}
                className="slot"
                data-selected={selectedSlot?.start_time === time}
              >
                {formatTime(time)}
              </button>
            ))}
          </div>

          <button
            onClick={() => selectedSlot && router.push('/book/confirm')}
            disabled={!selectedSlot}
            className="btn btn-primary btn-block"
          >
            {selectedSlot ? `Continue with ${formatTime(selectedSlot.start_time.slice(0, 5))} →` : 'Select a time to continue'}
          </button>
        </div>
      ) : (
        <p className="sub" style={{ textAlign: 'center', padding: '1rem 0' }}>Select a date to see available times</p>
      )}

      <button onClick={() => router.back()} className="btn-link" style={{ marginTop: '1.75rem' }}>← Back</button>
    </FlowShell>
  )
}
