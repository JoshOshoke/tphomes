'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LOCATIONS = [
  {
    city: 'Guzape',
    status: 'Active',
    region: 'Abuja',
    description: 'Nigeria\'s most prestigious hilltop address. Home to Abuja\'s elite, Guzape offers panoramic city views and unmatched security.',
    neighborhoods: ['Hutu Royal Polo Resort', 'Guzape Luxury Villas'],
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=85',
    active: true,
  },
  {
    city: 'Katampe',
    status: 'Active',
    region: 'Abuja',
    description: 'Where modern architecture meets serene suburban living. Katampe Extension is Abuja\'s fastest growing luxury corridor.',
    neighborhoods: ['Zanzibar Estate', 'Comfort Haven'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85',
    active: true,
  },
  {
    city: 'Lagos',
    status: 'Coming Soon',
    region: 'Lagos',
    description: 'TP Homes is bringing premium real estate to Nigeria\'s commercial capital. Lands, apartments, and rentals across Lagos\' finest addresses.',
    neighborhoods: ['Lekki', 'Victoria Island', 'Ikoyi', 'Gbagada'],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=85',
    active: false,
  },
]

function LocationCard({ location, index }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '520px',
        cursor: 'none',
        flex: 1,
      }}
    >
      {/* Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${location.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.5s',
        transform: hovered ? 'scale(1.06)' : 'scale(1)',
        filter: hovered
          ? 'brightness(0.28) saturate(0.5)'
          : 'brightness(0.45) saturate(0.65)',
      }} />

      {/* Gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.2) 55%, transparent 100%)',
      }} />

      {/* Coming soon overlay */}
      {!location.active && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(8,8,8,0.3)',
          zIndex: 1,
        }} />
      )}

      {/* Content */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        padding: '36px',
        zIndex: 2,
      }}>
        {/* Description — on hover */}
        <p style={{
          fontSize: '0.78rem',
          lineHeight: 1.8,
          fontWeight: 300,
          color: 'rgba(247,243,238,0.7)',
          marginBottom: '20px',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.5s ease',
          maxWidth: '320px',
        }}>{location.description}</p>

        {/* Neighborhoods — on hover */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '20px',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(12px)',
          transition: 'all 0.5s ease 0.08s',
        }}>
          {location.neighborhoods.map((n) => (
            <span key={n} style={{
              fontSize: '0.52rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(247,243,238,0.6)',
              border: '1px solid rgba(247,243,238,0.2)',
              padding: '5px 12px',
            }}>{n}</span>
          ))}
        </div>

        {/* City name */}
        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.8rem, 4vw, 4rem)',
          color: '#F7F3EE',
          letterSpacing: '0.04em',
          lineHeight: 1,
          marginBottom: '8px',
        }}>{location.city}</div>

        {/* Status */}
        <div style={{
          fontSize: '0.56rem',
          letterSpacing: '0.33em',
          textTransform: 'uppercase',
          color: location.active ? '#B8902A' : 'rgba(247,243,238,0.35)',
        }}>
          {location.status} · {location.region}
        </div>
      </div>
    </div>
  )
}

export default function Locations() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {

        // Title
        gsap.fromTo(titleRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        )

        // Cards slide up staggered
        const cards = cardsRef.current?.querySelectorAll('.loc-card')
        if (cards) {
          gsap.fromTo(cards,
            { y: 80, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 1,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              }
            }
          )
        }

      }, 100)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="locations"
      style={{
        background: '#F7F3EE',
        padding: 'clamp(80px, 10vw, 140px) clamp(20px, 5vw, 60px)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>

        {/* Header */}
        <div
          ref={titleRef}
          style={{
            marginBottom: '64px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <span style={{
              fontSize: '0.58rem',
              letterSpacing: '0.48em',
              textTransform: 'uppercase',
              color: '#B8902A',
              marginBottom: '16px',
              display: 'block',
            }}>Where We Are</span>
            <h2 style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
              fontWeight: 300,
              color: '#1A1714',
              lineHeight: 1.1,
            }}>
              Our <em style={{ fontStyle: 'italic', color: '#B8902A' }}>locations</em>
            </h2>
          </div>
          <p style={{
            fontSize: '0.82rem',
            lineHeight: 1.8,
            fontWeight: 300,
            color: '#8C857A',
            maxWidth: '380px',
          }}>
            Currently active in Abuja's most prestigious districts, with Lagos expansion launching soon.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          style={{
            display: 'flex',
            gap: '3px',
          }}
          className="loc-grid"
        >
          {LOCATIONS.map((location, index) => (
            <div
              key={location.city}
              className="loc-card"
              style={{ flex: 1, minWidth: 0 }}
            >
              <LocationCard location={location} index={index} />
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .loc-grid {
            flex-direction: column !important;
          }
          .loc-grid .loc-card {
            flex: none !important;
          }
        }
      `}</style>
    </section>
  )
}