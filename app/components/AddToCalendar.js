'use client'

import { calendarLinks } from '@/lib/calendarLinks'

export default function AddToCalendar({ appointment }) {
  if (!appointment) return null
  const { google, ics } = calendarLinks(appointment)

  return (
    <div style={{ marginBottom: '2rem' }}>
      <p className="sub" style={{ marginBottom: '0.75rem' }}>Add it to your calendar so you don&apos;t forget:</p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href={google} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">Google Calendar</a>
        <a href={ics} download="aarya-cuts-appointment.ics" className="btn btn-ghost btn-sm">Apple / Outlook (.ics)</a>
      </div>
    </div>
  )
}
