'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

// Shared chrome for the booking steps and the style quiz: nav, home pill, optional progress bar.
export default function FlowShell({ step, total = 4, children, width }) {
  const router = useRouter()

  return (
    <main className="min-h-screen">
      <button onClick={() => router.push('/')} className="back-pill">← Home</button>

      <nav className="nav nav-center">
        <Link href="/" className="brand"><span className="brand-mark" />Aarya Cuts</Link>
      </nav>

      <div className="flow page-in" style={width ? { maxWidth: width } : undefined}>
        {step != null && (
          <div className="progress">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} data-on={i < step} />
            ))}
          </div>
        )}
        {children}
      </div>
    </main>
  )
}

export function Loading() {
  return (
    <main className="center-screen">
      <div className="spinner" />
    </main>
  )
}

export function Check() {
  return (
    <svg className="check" viewBox="0 0 84 84">
      <circle cx="42" cy="42" r="38" />
      <path d="M26 44 l11 11 l22 -24" />
    </svg>
  )
}
