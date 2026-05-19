'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {
        gsap.fromTo(footerRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 95%',
              toggleActions: 'play none none reverse',
            }
          }
        )
      }, 100)
    }, footerRef)
    return () => ctx.revert()
  }, [])

  const year = new Date().getFullYear()

  const linkStyle = {
    fontSize: '0.58rem',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: 'rgba(247,243,238,0.32)',
    textDecoration: 'none',
    fontFamily: 'var(--font-montserrat)',
    transition: 'color 0.3s',
  }

  const navLinks = [
    { label: 'Properties', href: '#properties' },
    { label: 'Services', href: '#services' },
    { label: 'Locations', href: '#locations' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'WhatsApp', href: 'https://wa.me/2349028535401' },
  ]

  return (
    <footer
      ref={footerRef}
      style={{
        background: '#0A0806',
        borderTop: '1px solid rgba(184,144,42,0.12)',
        padding: 'clamp(48px, 6vw, 72px) clamp(20px, 5vw, 60px)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>

        {/* Top row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '48px',
          marginBottom: '64px',
          paddingBottom: '64px',
          borderBottom: '1px solid rgba(247,243,238,0.06)',
        }}>

          {/* Brand */}
          <div style={{ maxWidth: '320px' }}>
            <div style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: '1.8rem',
              fontWeight: 400,
              color: '#F7F3EE',
              letterSpacing: '0.15em',
              marginBottom: '16px',
            }}>
              <span style={{ color: '#D4AA4A' }}>TP</span> Homes
            </div>
            <p style={{
              fontSize: '0.78rem',
              lineHeight: 1.8,
              fontWeight: 300,
              color: 'rgba(247,243,238,0.35)',
              fontFamily: 'var(--font-montserrat)',
            }}>
              Where luxury meets prestige. Nigeria's finest real estate addresses in Abuja and Lagos.
            </p>
            <div style={{
              marginTop: '24px',
              display: 'flex',
              gap: '16px',
            }}>
              {socialLinks.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ ...linkStyle, color: 'rgba(247,243,238,0.25)' }}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <div style={{
              fontSize: '0.52rem',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#B8902A',
              marginBottom: '20px',
              fontFamily: 'var(--font-montserrat)',
            }}>Navigate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {navLinks.map(n => (
                <a key={n.label} href={n.href} style={linkStyle}>{n.label}</a>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <div style={{
              fontSize: '0.52rem',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#B8902A',
              marginBottom: '20px',
              fontFamily: 'var(--font-montserrat)',
            }}>Locations</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Guzape, Abuja', 'Katampe Extension, Abuja', 'Lagos — Coming Soon'].map(l => (
                <span key={l} style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.15em',
                  color: 'rgba(247,243,238,0.28)',
                  fontFamily: 'var(--font-montserrat)',
                }}>{l}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{
              fontSize: '0.52rem',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#B8902A',
              marginBottom: '20px',
              fontFamily: 'var(--font-montserrat)',
            }}>Get in Touch</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:09028535401" style={linkStyle}>090 285 35401</a>
              <a href="mailto:timipagehomes@gmail.com" style={{
                ...linkStyle,
                textTransform: 'none',
                letterSpacing: '0.05em',
              }}>timipagehomes@gmail.com</a>
              <a href="https://wa.me/2349028535401" target="_blank" rel="noopener noreferrer"
                style={{ ...linkStyle, color: 'rgba(37,211,102,0.5)' }}>
                WhatsApp Us
              </a>
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <span style={{
            fontSize: '0.55rem',
            letterSpacing: '0.15em',
            color: 'rgba(247,243,238,0.18)',
            fontFamily: 'var(--font-montserrat)',
          }}>
            © {year} TP Homes. All rights reserved.
          </span>
          <span style={{
            fontSize: '0.55rem',
            letterSpacing: '0.15em',
            color: 'rgba(247,243,238,0.12)',
            fontFamily: 'var(--font-montserrat)',
          }}>
            Where Your Dreams Find an Address.
          </span>
        </div>

      </div>
    </footer>
  )
}