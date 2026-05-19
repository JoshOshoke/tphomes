'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Manifesto() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const act1Ref = useRef(null)
  const act2aRef = useRef(null)
  const act2bRef = useRef(null)
  const act3aRef = useRef(null)
  const act3bRef = useRef(null)
  const stat1Ref = useRef(null)
  const stat2Ref = useRef(null)
  const stat3Ref = useRef(null)
  const stat4Ref = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {

        // Set all initial states
        gsap.set([
          act1Ref.current,
          act2aRef.current, act2bRef.current,
          act3aRef.current, act3bRef.current,
        ], { yPercent: 110 })

        gsap.set([
          stat1Ref.current, stat2Ref.current,
          stat3Ref.current, stat4Ref.current,
        ], { opacity: 0, scale: 0.8 })

        gsap.set(lineRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
        })

        // Main pinned timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=400%',
            pin: true,
            pinSpacing: true,
            scrub: 1.2,
          }
        })

        tl
          // Act 1 — "We don't sell houses."
          .to(act1Ref.current, {
            yPercent: 0, duration: 0.3, ease: 'power4.out'
          })
          .to({}, { duration: 0.25 })
          .to(act1Ref.current, {
            yPercent: -110, opacity: 0, duration: 0.25, ease: 'power3.in'
          })

          // Act 2 — "We deliver the life you always deserved."
          .to(act2aRef.current, {
            yPercent: 0, duration: 0.3, ease: 'power4.out'
          }, '-=0.05')
          .to(act2bRef.current, {
            yPercent: 0, duration: 0.3, ease: 'power4.out'
          }, '-=0.22')
          .to({}, { duration: 0.3 })
          .to([act2aRef.current, act2bRef.current], {
            yPercent: -110, opacity: 0, duration: 0.25, ease: 'power3.in'
          })

          // Act 3 — "From Guzape to Lagos — this is where ambition lives."
          .to(act3aRef.current, {
            yPercent: 0, duration: 0.3, ease: 'power4.out'
          }, '-=0.05')
          .to(act3bRef.current, {
            yPercent: 0, duration: 0.3, ease: 'power4.out'
          }, '-=0.22')
          .to({}, { duration: 0.35 })

          // Stats materialise in corners
          .to(stat1Ref.current, {
            opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out'
          })
          .to(stat2Ref.current, {
            opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out'
          }, '-=0.12')
          .to(stat3Ref.current, {
            opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out'
          }, '-=0.12')
          .to(stat4Ref.current, {
            opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out'
          }, '-=0.12')

          .to({}, { duration: 0.3 })

          // Act 3 text and stats fade
          .to([
            act3aRef.current, act3bRef.current,
            stat1Ref.current, stat2Ref.current,
            stat3Ref.current, stat4Ref.current,
          ], {
            opacity: 0, duration: 0.25
          })

          // Gold line draws across — transition signal
          .to(lineRef.current, {
            scaleX: 1, duration: 0.4, ease: 'power3.inOut'
          }, '-=0.05')

          // Background brightens to linen
          .to(bgRef.current, {
            filter: 'brightness(0) saturate(0)',
            duration: 0.3,
          }, '-=0.1')
          .to(sectionRef.current, {
            backgroundColor: '#F7F3EE',
            duration: 0.3,
          }, '-=0.2')

      }, 100)
    }, sectionRef)

    // Count up animation triggered independently
    const stats = [
      { ref: stat1Ref, count: 47 },
      { ref: stat2Ref, count: 3 },
      { ref: stat3Ref, count: 98 },
      { ref: stat4Ref, count: 210 },
    ]

    stats.forEach(({ ref, count }) => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const el = ref.current?.querySelector('[data-count]')
          if (!el) return
          const duration = 1600
          const startTime = performance.now()
          const step = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 3)
            el.textContent = Math.floor(ease * count)
            if (progress < 1) requestAnimationFrame(step)
            else el.textContent = count
          }
          requestAnimationFrame(step)
        }
      })
    })

    return () => ctx.revert()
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
        marginTop: '-100vh',
        zIndex: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background image — same from portal */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: '-10%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1800&q=85)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.15) saturate(0.5)',
          zIndex: 0,
        }}
      />

      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
        pointerEvents: 'none',
      }} />

      {/* ── ACT 1 ── */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center',
        width: '100%',
        padding: '0 60px',
      }}>
        <div style={{ overflow: 'hidden' }}>
          <div ref={act1Ref} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(3rem, 6vw, 6.5rem)',
            fontWeight: 300,
            color: '#F7F3EE',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            textShadow: '0 4px 40px rgba(0,0,0,0.5)',
          }}>
            We don't sell houses.
          </div>
        </div>
      </div>

      {/* ── ACT 2 ── */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center',
        width: '100%',
        padding: '0 60px',
      }}>
        <div style={{ overflow: 'hidden', marginBottom: '8px' }}>
          <div ref={act2aRef} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(3rem, 6vw, 6.5rem)',
            fontWeight: 300,
            color: '#F7F3EE',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            textShadow: '0 4px 40px rgba(0,0,0,0.5)',
          }}>
            We deliver the life
          </div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div ref={act2bRef} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(3rem, 6vw, 6.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#D4AA4A',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            textShadow: '0 4px 40px rgba(0,0,0,0.3)',
          }}>
            you always deserved.
          </div>
        </div>
      </div>

      {/* ── ACT 3 ── */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center',
        width: '100%',
        padding: '0 60px',
      }}>
        <div style={{ overflow: 'hidden', marginBottom: '8px' }}>
          <div ref={act3aRef} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(3rem, 6vw, 6.5rem)',
            fontWeight: 300,
            color: '#F7F3EE',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            textShadow: '0 4px 40px rgba(0,0,0,0.5)',
          }}>
            From Guzape to Lagos —
          </div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div ref={act3bRef} style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(3rem, 6vw, 6.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#D4AA4A',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            textShadow: '0 4px 40px rgba(0,0,0,0.3)',
          }}>
            this is where ambition lives.
          </div>
        </div>
      </div>

      {/* ── STATS — floating in corners ── */}

      {/* Top left */}
      <div ref={stat1Ref} style={{
        position: 'absolute',
        top: '15%', left: '8%',
        zIndex: 10, textAlign: 'left',
      }}>
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.5rem, 4vw, 4rem)',
          fontWeight: 400,
          color: '#F7F3EE',
          lineHeight: 1,
        }}>
          <span data-count="47">0</span>
          <span style={{ fontSize: '1.5rem', color: '#D4AA4A' }}>+</span>
        </div>
        <div style={{
          fontSize: '0.52rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(247,243,238,0.4)',
          marginTop: '6px',
        }}>Homes Delivered</div>
      </div>

      {/* Top right */}
      <div ref={stat2Ref} style={{
        position: 'absolute',
        top: '15%', right: '8%',
        zIndex: 10, textAlign: 'right',
      }}>
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.5rem, 4vw, 4rem)',
          fontWeight: 400,
          color: '#F7F3EE',
          lineHeight: 1,
        }}>
          <span data-count="3">0</span>
        </div>
        <div style={{
          fontSize: '0.52rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(247,243,238,0.4)',
          marginTop: '6px',
        }}>Prime Locations</div>
      </div>

      {/* Bottom left */}
      <div ref={stat3Ref} style={{
        position: 'absolute',
        bottom: '15%', left: '8%',
        zIndex: 10, textAlign: 'left',
      }}>
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.5rem, 4vw, 4rem)',
          fontWeight: 400,
          color: '#F7F3EE',
          lineHeight: 1,
        }}>
          <span data-count="98">0</span>
          <span style={{ fontSize: '1.5rem', color: '#D4AA4A' }}>%</span>
        </div>
        <div style={{
          fontSize: '0.52rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(247,243,238,0.4)',
          marginTop: '6px',
        }}>Client Satisfaction</div>
      </div>

      {/* Bottom right */}
      <div ref={stat4Ref} style={{
        position: 'absolute',
        bottom: '15%', right: '8%',
        zIndex: 10, textAlign: 'right',
      }}>
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.5rem, 4vw, 4rem)',
          fontWeight: 400,
          color: '#F7F3EE',
          lineHeight: 1,
        }}>
          <span style={{ fontSize: '1.5rem', color: '#D4AA4A' }}>₦</span>
          <span data-count="210">0</span>
          <span style={{ fontSize: '1.5rem', color: '#D4AA4A' }}>M+</span>
        </div>
        <div style={{
          fontSize: '0.52rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(247,243,238,0.4)',
          marginTop: '6px',
        }}>Avg. Property Value</div>
      </div>

      {/* Gold line — transition signal */}
      <div
        ref={lineRef}
        style={{
          position: 'absolute',
          top: '50%', left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(to right, transparent, #B8902A 20%, #B8902A 80%, transparent)',
          zIndex: 10,
          transformOrigin: 'left center',
        }}
      />

    </section>
  )
}