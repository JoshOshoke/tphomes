'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const formRef = useRef(null)
  const actionsRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', property: '', message: '',
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {
        gsap.to(bgRef.current, {
          yPercent: 20, ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
        })
        gsap.fromTo(line1Ref.current, { y: -80, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        })
        gsap.fromTo(line2Ref.current, { y: 80, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' }
        })
        gsap.fromTo(formRef.current, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
        })
        gsap.fromTo(actionsRef.current, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: actionsRef.current, start: 'top 90%', toggleActions: 'play none none reverse' }
        })
      }, 100)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  const fieldStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(247,243,238,0.15)',
    padding: '12px 0',
    fontSize: '0.82rem',
    color: '#F7F3EE',
    fontFamily: 'var(--font-montserrat)',
    fontWeight: 300,
    outline: 'none',
    letterSpacing: '0.05em',
  }

  const labelStyle = {
    fontSize: '0.52rem',
    letterSpacing: '0.35em',
    textTransform: 'uppercase',
    color: 'rgba(247,243,238,0.35)',
    display: 'block',
    marginBottom: '8px',
  }

  const waLink = 'https://wa.me/2349028535401?text=Hi%2C%20I%20am%20interested%20in%20a%20TP%20Homes%20property'
  const callLink = 'tel:+2349028535401'
  const mailLink = 'mailto:timipagehomes@gmail.com'
  const tel2 = 'tel:09028535401'

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        position: 'relative', width: '100%', minHeight: '100vh',
        overflow: 'hidden', background: '#080808',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: 'clamp(100px, 12vw, 160px) clamp(20px, 5vw, 60px)',
        zIndex: 2,
      }}
    >
      <div ref={bgRef} style={{
        position: 'absolute', inset: '-25%',
        backgroundImage: 'url(https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2000&q=85)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(0.12) saturate(0.4)', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '900px' }}>

        <div style={{
          fontSize: '0.58rem', letterSpacing: '0.55em',
          textTransform: 'uppercase', color: '#B8902A',
          marginBottom: '28px', textAlign: 'center',
        }}>Ready to move?</div>

        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div style={{ overflow: 'hidden' }}>
            <div ref={line1Ref} style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(3.5rem, 8vw, 8rem)',
              fontWeight: 300, lineHeight: 0.92,
              color: '#F7F3EE', letterSpacing: '0.02em',
            }}>Your Dream</div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div ref={line2Ref} style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(3.5rem, 8vw, 8rem)',
              fontWeight: 300, lineHeight: 0.92,
              color: '#D4AA4A', fontStyle: 'italic',
              letterSpacing: '0.02em',
            }}>Starts Here.</div>
          </div>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{
              fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem',
              fontWeight: 300, color: '#D4AA4A',
              marginBottom: '16px', fontStyle: 'italic',
            }}>Thank you.</div>
            <p style={{
              fontSize: '0.85rem', fontWeight: 300,
              color: 'rgba(247,243,238,0.5)', lineHeight: 1.8,
            }}>
              Your enquiry has been received. A TP Homes agent will be in touch shortly.
            </p>
          </div>
        ) : (
          <div>
            <div ref={formRef}>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 48px', marginBottom: '32px' }}>
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input type="text" placeholder="Your full name" required value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })} style={fieldStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input type="tel" placeholder="Your phone number" required value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })} style={fieldStyle} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 48px', marginBottom: '32px' }}>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input type="email" placeholder="Your email address" required value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })} style={fieldStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Property Interest</label>
                    <input type="text" placeholder="e.g. Comfort Haven" value={form.property}
                      onChange={e => setForm({ ...form, property: e.target.value })} style={fieldStyle} />
                  </div>
                </div>

                <div style={{ marginBottom: '40px' }}>
                  <label style={labelStyle}>Message</label>
                  <textarea placeholder="Tell us about your ideal home..." value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...fieldStyle, resize: 'none', height: '90px', paddingTop: '8px' }} />
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%',
                  background: loading ? 'rgba(184,144,42,0.5)' : '#B8902A',
                  color: '#1A1714', border: 'none', padding: '18px',
                  fontSize: '0.62rem', letterSpacing: '0.3em',
                  textTransform: 'uppercase', fontWeight: 700,
                  cursor: 'none', fontFamily: 'var(--font-montserrat)',
                  marginBottom: '16px',
                }}>
                  {loading ? 'Sending...' : 'Send Enquiry'}
                </button>
              </form>
            </div>

            <div ref={actionsRef} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
              <a href={waLink} target="_blank" rel="noopener noreferrer" style={{
                display: 'block', textAlign: 'center', padding: '16px',
                border: '1px solid rgba(37,211,102,0.3)',
                background: 'rgba(37,211,102,0.06)', color: '#25D366',
                fontSize: '0.58rem', letterSpacing: '0.22em',
                textTransform: 'uppercase', fontWeight: 600,
                textDecoration: 'none', fontFamily: 'var(--font-montserrat)',
              }}>Chat on WhatsApp</a>

              <a href={callLink} style={{
                display: 'block', textAlign: 'center', padding: '16px',
                border: '1px solid rgba(220,50,50,0.35)',
                background: 'rgba(220,50,50,0.08)', color: '#FF6B6B',
                fontSize: '0.58rem', letterSpacing: '0.22em',
                textTransform: 'uppercase', fontWeight: 600,
                textDecoration: 'none', fontFamily: 'var(--font-montserrat)',
              }}>Speak to an Agent Now</a>
            </div>

            <div style={{
              marginTop: '48px', paddingTop: '28px',
              borderTop: '1px solid rgba(247,243,238,0.08)',
              display: 'flex', justifyContent: 'center',
              gap: '40px', flexWrap: 'wrap',
            }}>
              <a href={mailLink} style={{
                fontSize: '0.6rem', letterSpacing: '0.15em',
                color: 'rgba(247,243,238,0.3)', textDecoration: 'none',
                fontFamily: 'var(--font-montserrat)',
              }}>timipagehomes@gmail.com</a>
              <span style={{ color: 'rgba(247,243,238,0.1)', fontSize: '0.6rem' }}>|</span>
              <a href={tel2} style={{
                fontSize: '0.6rem', letterSpacing: '0.15em',
                color: 'rgba(247,243,238,0.3)', textDecoration: 'none',
                fontFamily: 'var(--font-montserrat)',
              }}>090 285 35401</a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        input::placeholder, textarea::placeholder {
          color: rgba(247,243,238,0.18);
          font-size: 0.78rem;
        }
        input:focus, textarea:focus {
          border-bottom-color: rgba(184,144,42,0.6) !important;
        }
        @media (max-width: 768px) {
          .cta-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}