'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BG_IMAGES = [
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1800&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=85',
]

export default function BrandStatement() {
  const sectionRef = useRef(null)
  const maskedTextRef = useRef(null)
  const subtitleRef = useRef(null)
  const tagRef = useRef(null)
  const bgRef = useRef(null)
  const gradientRef = useRef(null)
  const overlayRef = useRef(null)
  const portalRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {

        gsap.set(bgRef.current, {
          scale: 1.8,
          opacity: 0,
          filter: 'brightness(0.05) saturate(0.2)',
        })
        gsap.set(gradientRef.current, { opacity: 0 })
        gsap.set(overlayRef.current, { opacity: 1 })
        gsap.set(portalRef.current, {
          scale: 0,
          opacity: 0,
          xPercent: -50,
          yPercent: -50,
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=280%',
            pin: true,
            pinSpacing: true,
            scrub: 1.5,
          }
        })

        tl
          // Phase 1 — entrance
          .fromTo(tagRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.2 }
          )
          .fromTo(maskedTextRef.current,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' },
            '-=0.05'
          )
          .fromTo(subtitleRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.2 },
            '-=0.05'
          )

          // Phase 2 — hold
          .to({}, { duration: 0.15 })

          // Phase 3 — portal opens from the O
          .to([tagRef.current, subtitleRef.current], {
            opacity: 0, y: -20, duration: 0.15,
          })
          .to(portalRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.in',
          }, '-=0.1')

          // Text zooms toward viewer — flying through the O
          .to(maskedTextRef.current, {
            scale: 2.5,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.in',
          }, '-=0.25')

          // Portal expands to fill screen
          .to(portalRef.current, {
            scale: 40,
            duration: 0.5,
            ease: 'power3.in',
          }, '-=0.3')

          // Background image revealed
          .to(bgRef.current, {
            scale: 1,
            opacity: 1,
            filter: 'brightness(0.3) saturate(0.8)',
            duration: 0.4,
            ease: 'power2.inOut',
          }, '-=0.25')

          // Dark overlay lifts
          .to(overlayRef.current, {
            opacity: 0,
            duration: 0.3,
          }, '-=0.3')

          // Portal fades — we're through
          .to(portalRef.current, {
            opacity: 0,
            duration: 0.2,
          }, '-=0.2')

          // Gradient bleeds in for Manifesto handoff
          .to(gradientRef.current, {
            opacity: 1,
            duration: 0.35,
            ease: 'power2.inOut',
          })

      }, 100)
    }, sectionRef)

    // Background carousel
    let currentIndex = 0
    const cycleBackground = () => {
      currentIndex = (currentIndex + 1) % BG_IMAGES.length
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          opacity: 0,
          duration: 1.2,
          ease: 'power2.inOut',
          onComplete: () => {
            if (bgRef.current) {
              bgRef.current.style.backgroundImage = `url(${BG_IMAGES[currentIndex]})`
              gsap.to(bgRef.current, {
                opacity: 1,
                duration: 1.2,
                ease: 'power2.inOut',
              })
            }
          }
        })
      }
    }

    const carouselInterval = setInterval(cycleBackground, 4000)

    return () => {
      ctx.revert()
      clearInterval(carouselInterval)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#0F0D0A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Dark base */}
      <div ref={overlayRef} style={{
        position: 'absolute', inset: 0,
        background: '#0F0D0A',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* Cycling background */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: '-20%',
          backgroundImage: `url(${BG_IMAGES[0]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
          willChange: 'transform, filter, opacity',
        }}
      />

      {/* Portal — positioned over the O in HOMES */}
      <div
        ref={portalRef}
        style={{
          position: 'absolute',
          top: '58%',
          left: '58%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          backgroundImage: `url(${BG_IMAGES[0]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 6,
          pointerEvents: 'none',
          willChange: 'transform, opacity',
          transformOrigin: 'center center',
        }}
      />

      {/* Gradient handoff to Manifesto */}
      <div
        ref={gradientRef}
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '65%',
          background: 'linear-gradient(to bottom, transparent 0%, #F7F3EE 100%)',
          zIndex: 4,
          pointerEvents: 'none',
          opacity: 0,
        }}
      />

      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
        pointerEvents: 'none',
      }} />

      {/* Tag */}
      <div ref={tagRef} style={{
        position: 'relative', zIndex: 5,
        fontSize: '0.58rem',
        letterSpacing: '0.55em',
        textTransform: 'uppercase',
        color: '#D4AA4A',
        marginBottom: '32px',
        opacity: 0,
      }}>
        Nigeria's Finest Addresses
      </div>

      {/* Masked headline */}
      <div
        ref={maskedTextRef}
        style={{
          position: 'relative', zIndex: 5,
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(5rem, 16vw, 15rem)',
          fontWeight: 600,
          lineHeight: 0.9,
          letterSpacing: '-0.01em',
          textAlign: 'center',
          backgroundImage: `url(${BG_IMAGES[0]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0,
          willChange: 'transform, opacity',
        }}
      >
        TP<br />Homes
      </div>

      {/* Subtitle */}
      <div ref={subtitleRef} style={{
        position: 'relative', zIndex: 5,
        marginTop: '48px',
        textAlign: 'center',
        opacity: 0,
      }}>
        <div style={{
          width: '40px', height: '1px',
          background: '#B8902A',
          margin: '0 auto 24px',
        }} />
        <p style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(1rem, 2vw, 1.4rem)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: 'rgba(247,243,238,0.55)',
          letterSpacing: '0.08em',
          lineHeight: 1.7,
        }}>
          Where luxury meets prestige<br />
          Guzape · Katampe · Zanzibar · Lagos
        </p>
      </div>

    </section>
  )
}