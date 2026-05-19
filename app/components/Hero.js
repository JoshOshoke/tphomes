'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef(null)
  const overlayRef = useRef(null)
  const imageRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const line3Ref = useRef(null)
  const subtitleRef = useRef(null)
  const actionsRef = useRef(null)
  const statsRef = useRef(null)
  const dividerRef = useRef(null)
  const introTextRef = useRef(null)
  const navRef = useRef(null)
  const contentRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {
        gsap.set([line1Ref.current, line2Ref.current, line3Ref.current], { yPercent: 110 })
        gsap.set([subtitleRef.current, actionsRef.current, statsRef.current], { opacity: 0, y: 24 })
        gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' })
        gsap.set(imageRef.current, { scale: 1.2, opacity: 0 })
        gsap.set(overlayRef.current, { opacity: 1 })
        gsap.set(navRef.current, { opacity: 0, y: -16 })

        const tl = gsap.timeline({ delay: 0.3 })
        tl
          .to(introTextRef.current, { opacity: 1, duration: 0.9, ease: 'power2.out' })
          .to(introTextRef.current, { opacity: 0, duration: 0.6, ease: 'power2.in', delay: 0.7 })
          .to(overlayRef.current, { opacity: 0, duration: 1.4, ease: 'power3.inOut' })
          .to(imageRef.current, { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' }, '<')
          .to(navRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.8')
          .to(line1Ref.current, { yPercent: 0, duration: 1.1, ease: 'power4.out' }, '-=0.5')
          .to(line2Ref.current, { yPercent: 0, duration: 1.1, ease: 'power4.out' }, '-=0.85')
          .to(line3Ref.current, { yPercent: 0, duration: 1.1, ease: 'power4.out' }, '-=0.85')
          .to(dividerRef.current, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
          .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
          .to(actionsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
          .to(statsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          pinSpacing: true,
          scrub: 1.2,
          onUpdate: (self) => {
            const p = self.progress
            gsap.set(imageRef.current, { scale: 1 + p * 0.15 })
            gsap.set(line1Ref.current, { yPercent: -p * 80, opacity: 1 - p * 2 })
            gsap.set(line2Ref.current, { yPercent: -p * 50, opacity: 1 - p * 2 })
            gsap.set(line3Ref.current, { yPercent: p * 80, opacity: 1 - p * 2 })
            gsap.set(contentRef.current, { opacity: 1 - p * 2.5, y: -p * 60 })
          }
        })
      }, 100)
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const navLinks = ['Properties', 'Services', 'Locations', 'About']

  return (
    <>
      {/* ── NAV ── */}
      <nav ref={navRef} style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '24px 60px',
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        opacity: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)',
      }}>
        {/* Logo */}
        <a href="/" style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: '1.15rem',
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: '#F7F3EE',
          fontWeight: 600,
          justifySelf: 'start',
          textShadow: '0 2px 12px rgba(0,0,0,0.5)',
        }}>
          <span style={{ color: '#D4AA4A' }}>TP</span> Homes
        </a>

        {/* Desktop links — center */}
        <ul style={{
          display: 'flex', gap: '40px', listStyle: 'none',
        }} className="desktop-nav">
          {navLinks.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} style={{
                fontSize: '0.6rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'rgba(247,243,238,0.88)',
                fontWeight: 500,
                textShadow: '0 1px 8px rgba(0,0,0,0.5)',
              }}>{item}</a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Desktop CTA */}
          <a href="#contact" className="desktop-nav" style={{
            fontSize: '0.6rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#1A1714',
            background: '#D4AA4A',
            padding: '11px 26px',
            fontWeight: 600,
            display: 'inline-block',
          }}>
            Book a Visit
          </a>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger"
            style={{
              background: 'none', border: 'none',
              cursor: 'pointer', padding: '4px',
              display: 'flex', flexDirection: 'column',
              gap: '5px', zIndex: 200,
            }}
          >
            <span style={{
              display: 'block', width: '24px', height: '1.5px',
              background: '#F7F3EE',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
            }} />
            <span style={{
              display: 'block', width: '24px', height: '1.5px',
              background: '#F7F3EE',
              transition: 'all 0.3s',
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block', width: '24px', height: '1.5px',
              background: '#F7F3EE',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(10,8,6,0.97)',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity 0.4s ease',
      }}>
        {navLinks.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2.2rem, 6vw, 3.5rem)',
              fontWeight: 300,
              color: '#F7F3EE',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'color 0.3s',
            }}>{item}</a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)} style={{
          marginTop: '20px',
          fontSize: '0.65rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: '#1A1714',
          background: '#D4AA4A',
          padding: '14px 40px',
          fontWeight: 600,
        }}>Book a Visit</a>
      </div>

      {/* ── HERO ── */}
      <section ref={containerRef} style={{
        position: 'relative',
        width: '100%', height: '100vh',
        overflow: 'hidden',
        background: '#080808',
      }}>
        {/* Intro overlay */}
        <div ref={overlayRef} style={{
          position: 'absolute', inset: 0,
          background: '#080808', zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <p ref={introTextRef} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
            fontStyle: 'italic', fontWeight: 300,
            color: 'rgba(247,243,238,0.9)',
            letterSpacing: '0.25em', opacity: 0,
          }}>Prestige.</p>
        </div>

        {/* Full screen image */}
        <div ref={imageRef} style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=90)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0,
        }} />

        {/* Gradient */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.4) 45%, rgba(8,8,8,0.15) 100%)',
        }} />

        {/* ── CENTER HEADLINE ── */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -54%)',
          zIndex: 10,
          textAlign: 'center',
          width: '100%',
          padding: '0 40px',
        }}>
          <div style={{ overflow: 'hidden' }}>
            <div ref={line1Ref} style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(4.5rem, 9vw, 10rem)',
              fontWeight: 300, lineHeight: 0.95,
              color: '#F7F3EE',
              textShadow: '0 4px 40px rgba(0,0,0,0.5)',
            }}>Where</div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div ref={line2Ref} style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(4.5rem, 9vw, 10rem)',
              fontWeight: 300, lineHeight: 0.95,
              color: '#F7F3EE',
              textShadow: '0 4px 40px rgba(0,0,0,0.5)',
            }}>Dreams</div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div ref={line3Ref} style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(4.5rem, 9vw, 10rem)',
              fontWeight: 300, lineHeight: 0.95,
              color: '#D4AA4A',
              fontStyle: 'italic',
              textShadow: '0 4px 40px rgba(0,0,0,0.3)',
            }}>Find Home.</div>
          </div>
        </div>

        {/* ── BOTTOM CONTENT ── */}
        <div ref={contentRef} style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          zIndex: 10,
          padding: '48px 60px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          background: 'linear-gradient(to top, rgba(8,8,8,0.7) 0%, transparent 100%)',
        }}>
          {/* Left */}
          <div style={{ maxWidth: '460px' }}>
            <div ref={dividerRef} style={{
              width: '44px', height: '1px',
              background: '#B8902A',
              marginBottom: '18px',
            }} />
            <p ref={subtitleRef} style={{
              fontSize: '0.85rem',
              lineHeight: 1.8,
              fontWeight: 300,
              color: 'rgba(247,243,238,0.75)',
              marginBottom: '28px',
              textShadow: '0 1px 12px rgba(0,0,0,0.6)',
            }}>
              Luxury residences crafted for those who refuse to settle. From Guzape to Katampe — homes that carry your ambition.
            </p>
            <div ref={actionsRef} style={{
              display: 'flex', alignItems: 'center', gap: '24px',
            }}>
              <a href="#properties" style={{
                fontSize: '0.6rem', letterSpacing: '0.28em',
                textTransform: 'uppercase',
                background: '#B8902A', color: '#1A1714',
                padding: '14px 32px', fontWeight: 600,
              }}>Explore Properties</a>
              <a href="#contact" style={{
                fontSize: '0.6rem', letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'rgba(247,243,238,0.7)',
                fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: '10px',
              }}>
                Book a Tour
                <span style={{ width: '24px', height: '1px', background: 'currentColor', display: 'inline-block' }} />
              </a>
            </div>
          </div>

          {/* Right — stats */}
          <div ref={statsRef} style={{
            display: 'flex', gap: '44px',
            paddingLeft: '44px',
            borderLeft: '1px solid rgba(247,243,238,0.12)',
          }}>
            {[
              { val: '47+', label: 'Homes Delivered' },
              { val: '₦150M', label: 'Starting Price' },
              { val: '3', label: 'Prime Locations' },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '2rem', fontWeight: 400,
                  color: '#F7F3EE', lineHeight: 1,
                  textShadow: '0 2px 12px rgba(0,0,0,0.4)',
                }}>{s.val}</div>
                <div style={{
                  fontSize: '0.5rem', letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(247,243,238,0.4)',
                  marginTop: '5px',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '32px',
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '6px',
        }}>
          <span style={{
            fontSize: '0.45rem', letterSpacing: '0.5em',
            textTransform: 'uppercase',
            color: 'rgba(247,243,238,0.35)',
          }}>Scroll</span>
          <div style={{
            width: '1px', height: '44px',
            background: 'linear-gradient(to bottom, #B8902A, transparent)',
            animation: 'scrollDrop 2s ease-in-out infinite',
          }} />
        </div>
      </section>

      <style>{`
        @keyframes scrollDrop {
          0% { transform: scaleY(0); transform-origin: top; opacity: 1; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: bottom; opacity: 0; }
        }
        .desktop-nav { display: flex !important; }
        .hamburger { display: none !important; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          nav { padding: 24px 28px !important; grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  )
}