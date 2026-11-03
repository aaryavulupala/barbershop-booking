'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Reveal from './components/Reveal'

const WORK = [
  { src: '/images/Haircut1.png', alt: 'Taper haircut', label: 'Taper' },
  { src: '/images/Haircut2.png', alt: 'Taper haircut', label: 'Taper' },
  { src: '/images/Haircut3.png', alt: 'Taper haircut', label: 'Taper' },
  { src: '/images/Haircut4.png', alt: 'Taper haircut', label: 'Taper' },
  { src: '/images/Haircut5.png', alt: 'Taper haircut', label: 'Taper' },
  { src: '/images/Haircut6.png', alt: 'Buzz cut', label: 'Buzz cut' },
]

const SERVICES = [
  { name: 'Fade', duration: '30 min', price: '$25' },
  { name: 'Haircut', duration: '20 min', price: '$25' },
  { name: 'Beard Trim', duration: '10 min', price: '$5' },
]

const SOCIALS = [
  { label: 'Instagram', handle: '@the_chop_shop1', href: 'https://www.instagram.com/the_chop_shop1/' },
  { label: 'TikTok', handle: '@chopshopbarbers0', href: 'https://www.tiktok.com/@chopshopbarbers0' },
]

const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'
const SI = 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons'
const TOOLS = [
  { name: 'Next.js', logo: `${CDN}/nextjs/nextjs-original.svg` },
  { name: 'React', logo: `${CDN}/react/react-original.svg` },
  { name: 'Node.js', logo: `${CDN}/nodejs/nodejs-original.svg` },
  { name: 'Supabase', logo: `${CDN}/supabase/supabase-original.svg` },
  { name: 'PostgreSQL', logo: `${CDN}/postgresql/postgresql-original.svg` },
  { name: 'Stripe', logo: `${SI}/stripe.svg` },
  { name: 'Resend', logo: `${SI}/resend.svg` },
  { name: 'Twilio', logo: `${SI}/twilio.svg` },
  { name: 'Vercel', logo: `${CDN}/vercel/vercel-original.svg` },
  { name: 'GitHub', logo: `${CDN}/github/github-original.svg` },
]

export default function Home() {
  const router = useRouter()
  const book = () => router.push('/book')

  return (
    <main>
      {/* ── NAV ── */}
      <nav className="nav">
        <Link href="/" className="brand"><span className="brand-mark" />Aarya Cuts</Link>
        <div className="nav-links">
          <a href="#work" className="nav-link">Work</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="/style-quiz" className="nav-link">Style quiz</a>
          <button onClick={book} className="btn btn-primary btn-sm">Book now</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <p className="eyebrow rise" style={{ '--d': '0.05s', marginBottom: '1.5rem' }}>
          Princeton &amp; New Brunswick, NJ
        </p>
        <h1 className="display rise" style={{ '--d': '0.15s' }}>
          A fresh cut,<br /><em>wherever</em> you are.
        </h1>
        <p className="lead rise" style={{ '--d': '0.3s', maxWidth: '30rem', margin: '0 auto 2.5rem' }}>
          Precision cuts. Clean experience. On your schedule — affordable, and at your door.
        </p>
        <div className="rise" style={{ '--d': '0.42s', display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={book} className="btn btn-primary">Book an appointment</button>
          <a href="/style-quiz" className="btn btn-ghost">Take the style quiz</a>
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="container-wide">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Portfolio</p>
          <h2 className="section-title">The work</h2>
        </Reveal>
        <div className="gallery">
          {WORK.map((w, i) => (
            <Reveal key={w.src} delay={(i % 3) * 0.1} as="figure" className="tile">
              <img src={w.src} alt={w.alt} loading="lazy" />
              <figcaption>{w.label}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="container" style={{ paddingTop: 0 }}>
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Your barber</p>
          <h2 className="section-title">About</h2>
          <div className="about">
            <img src="/images/ProfessionalHeadShot.png" alt="Aarya Vulupala" className="avatar" />
            <div>
              <p className="font-display" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Aarya Vulupala</p>
              <p className="lead" style={{ fontSize: '0.98rem' }}>
                I&apos;m a barber based in Princeton &amp; New Brunswick, New Jersey. I bring the barbershop experience to you — at home, at the office, wherever works. Precision cuts, clean fades, and zero commute.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── TICKER ── */}
      <div className="marquee" aria-label="Built with">
        <div className="marquee-track">
          {[...TOOLS, ...TOOLS].map((tool, i) => (
            <div key={i} className="marquee-item">
              <img src={tool.logo} alt="" width={22} height={22} style={{ objectFit: 'contain' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--ink-2)', letterSpacing: '0.04em' }}>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Menu</p>
          <h2 className="section-title">Services</h2>
          <div>
            {SERVICES.map((s) => (
              <div key={s.name} className="service-row">
                <div>
                  <p className="font-display" style={{ fontSize: '1.3rem' }}>{s.name}</p>
                  <p className="sub">{s.duration}</p>
                </div>
                <span className="price">{s.price}</span>
              </div>
            ))}
          </div>
          <button onClick={book} className="btn btn-primary btn-block" style={{ marginTop: '2rem' }}>Book now</button>
        </Reveal>
      </section>

      {/* ── SOCIAL ── */}
      <section id="social" className="container" style={{ paddingTop: 0 }}>
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Social</p>
          <h2 className="section-title">Follow the work</h2>
          <div className="option-list">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="option" style={{ textDecoration: 'none' }}>
                <span className="option-title" style={{ margin: 0 }}>{s.label}</span>
                <span className="sub">{s.handle} <span className="arrow">→</span></span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--ink)', color: 'var(--paper)', padding: '3.5rem 1.5rem', textAlign: 'center' }}>
        <p className="font-display" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Aarya Cuts</p>
        <p style={{ fontSize: '0.82rem', color: '#a79f90' }}>&copy; {new Date().getFullYear()} Aarya Cuts · Princeton &amp; New Brunswick, New Jersey</p>
        <a href="/admin/login" style={{ fontSize: '0.75rem', color: '#6f685b', textDecoration: 'none', marginTop: '1rem', display: 'inline-block' }}>Barber login</a>
      </footer>
    </main>
  )
}
