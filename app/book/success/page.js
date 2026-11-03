'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import AddToCalendar from '@/app/components/AddToCalendar'
import { Check } from '@/app/components/FlowShell'

function SuccessContent() {
  const [status, setStatus] = useState('loading')
  const [appointment, setAppointment] = useState(null)
  const [failReason, setFailReason] = useState(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    async function finalizeBooking() {
      if (!sessionId) { router.push('/'); return }

      const res = await fetch(`/api/checkout/verify?session_id=${sessionId}`)
      const data = await res.json()

      if (data.success) {
        setAppointment(data.appointment)
        setStatus('success')
        ;['selectedService', 'selectedBarber', 'selectedSlot', 'styleQuizPick'].forEach((k) => localStorage.removeItem(k))
      } else {
        setFailReason(data.reason || null)
        setStatus('error')
      }
    }
    finalizeBooking()
  }, [sessionId])

  if (status === 'loading') return (
    <main className="center-screen">
      <div className="spinner" style={{ marginBottom: '1rem' }} />
      <p className="sub">Confirming your booking...</p>
    </main>
  )

  if (status === 'error') return (
    <main className="center-screen page-in">
      <h1 className="page-title">{failReason === 'slot_taken' ? 'That time was just taken' : 'Something went wrong'}</h1>
      <p className="sub" style={{ marginBottom: '2rem', maxWidth: '26rem' }}>
        {failReason === 'slot_taken'
          ? 'Someone booked it a moment before you. Your payment has been refunded in full. Please pick another time.'
          : 'Your payment may have gone through but the booking failed. Please contact us.'}
      </p>
      <button onClick={() => router.push('/')} className="btn btn-primary">Go home</button>
    </main>
  )

  return (
    <main className="center-screen">
      <Check />
      <h1 className="page-title rise" style={{ '--d': '0.7s' }}>You&apos;re booked &amp; paid!</h1>
      <p className="sub rise" style={{ '--d': '0.8s', marginBottom: '2.5rem' }}>Payment confirmed. Check your email for your receipt and booking details.</p>
      <div className="rise" style={{ '--d': '0.9s' }}>
        <AddToCalendar appointment={appointment} />
        <button onClick={() => router.push('/')} className="btn btn-primary">Back to home</button>
      </div>
    </main>
  )
}

export default function Success() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  )
}