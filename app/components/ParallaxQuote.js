'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ParallaxQuote() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const wordsRef = useRef([])
  const lineRef = useRef(null)
  const attrRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {

        // Background parallax — moves slower than scroll
        gsap.to(bgRef.current, {
          yPercent: 25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        })

        // Words assemble one by one on scroll
        const words = wordsRef.current.filter(Boolean)
        gsap.fromTo(words,
          { opacity: 0.08, y: 18 },
          {
            opacity: 1, y: 0,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'center 40%',
              scrub: 1,
            }
          }
        )

        // Gold line
        gsap.fromTo(lineRef.current,
          { scaleX: 0, transformOrigin: 'center center' },
          {
            scaleX: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: attrRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        )

        // Attribution
        gsap.fromTo(attrRef.current,
          { opacity: 0, y: 16 },
          {
            opacity: 1, y: 0, duration: 0.8,
            scrollTrigger: {
              trigger: attrRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        )

      }, 100)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const quoteWords = [
    'A', 'home', 'is', 'not', 'just', 'an', 'address.',
    'It', 'is', 'where', 'ambition', 'rests,',
    'where', 'family', 'grows,',
    'and', 'where', 'legacy', 'begins.',
  ]

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Parallax background */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: '-25%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.15) saturate(0.5)',
          zIndex: 0,
          willChange: 'transform',
        }}
      />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.7) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
        pointerEvents: 'none',
      }} />

      {/* Quote */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        maxWidth: '900px',
        padding: '0 48px',
      }}>
        {/* Opening mark */}
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: '6rem',
          lineHeight: 0.4,
          color: '#B8902A',
          opacity: 0.25,
          marginBottom: '32px',
          display: 'block',
        }}>"</div>

        {/* Words */}
        <p style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(1.8rem, 3.5vw, 3.2rem)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: '#F7F3EE',
          lineHeight: 1.6,
          letterSpacing: '0.02em',
        }}>
          {quoteWords.map((word, i) => (
            <span
              key={i}
              ref={el => wordsRef.current[i] = el}
              style={{
                display: 'inline-block',
                marginRight: '0.28em',
                opacity: 0.08,
                willChange: 'opacity, transform',
                color: ['ambition', 'legacy', 'rests,', 'begins.'].includes(word)
                  ? '#D4AA4A' : '#F7F3EE',
              }}
            >
              {word}
            </span>
          ))}
        </p>

        {/* Gold line */}
        <div
          ref={lineRef}
          style={{
            width: '60px',
            height: '1px',
            background: '#B8902A',
            margin: '40px auto 24px',
          }}
        />

        {/* Attribution */}
        <div
          ref={attrRef}
          style={{
            fontSize: '0.58rem',
            letterSpacing: '0.45em',
            textTransform: 'uppercase',
            color: '#B8902A',
          }}
        >
          — The TP Homes Philosophy
        </div>
      </div>
    </section>
  )
}