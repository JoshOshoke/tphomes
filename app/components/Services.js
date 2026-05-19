'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    name: 'Buy',
    description: 'Find the home you have always envisioned. Our expert agents guide you through Abuja\'s most prestigious estates, matching your lifestyle with properties that exceed expectation. From first consultation to key handover — seamless.',
    features: [
      'Personalised property matching',
      'Site visits & virtual tours',
      'Legal documentation support',
      'Mortgage & financing advisory',
      'Post-purchase concierge',
    ],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=85',
  },
  {
    num: '02',
    name: 'Sell',
    description: 'Maximise the value of your property with TP Homes\' proven sales strategy. Our market intelligence, staging expertise, and buyer network ensures your home sells at its true worth — fast and without compromise.',
    features: [
      'Free professional valuation',
      'Premium listing & marketing',
      'Qualified buyer network',
      'Expert negotiation',
      'Smooth closing process',
    ],
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f28f9c9b?w=800&q=85',
  },
  {
    num: '03',
    name: 'Rent',
    description: 'Luxury living does not require ownership. Access TP Homes\' curated rental portfolio — fully managed, meticulously maintained residences in Abuja\'s most sought-after addresses. Flexible terms, zero hassle.',
    features: [
      'Short & long-term leases',
      'Fully furnished options',
      '24/7 maintenance support',
      'Tenant screening & management',
      'Premium locations only',
    ],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=85',
  },
  {
    num: '04',
    name: 'Invest',
    description: 'Nigeria\'s real estate market is among Africa\'s most resilient investment vehicles. TP Homes connects investors to high-yield opportunities — off-plan properties, land banking, and managed rental portfolios designed to grow wealth.',
    features: [
      'Off-plan investment opportunities',
      'Land banking in prime zones',
      'Rental yield optimisation',
      'Portfolio management',
      'Market intelligence reports',
    ],
    image: 'https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=800&q=85',
  },
]

function ServiceRow({ service, index, isOpen, onToggle }) {
  const bodyRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    if (!bodyRef.current || !contentRef.current) return

    if (isOpen) {
      gsap.fromTo(bodyRef.current,
        { height: 0 },
        { height: 'auto', duration: 0.6, ease: 'power3.inOut' }
      )
      gsap.fromTo(contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', delay: 0.2 }
      )
    } else {
      gsap.to(bodyRef.current, {
        height: 0, duration: 0.5, ease: 'power3.inOut'
      })
      gsap.to(contentRef.current, {
        opacity: 0, duration: 0.2
      })
    }
  }, [isOpen])

  return (
    <div style={{ borderTop: '1px solid rgba(247,243,238,0.08)' }}>
      <div
        onClick={onToggle}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '32px 0',
          cursor: 'none',
        }}
      >
        <span style={{
          fontSize: '0.58rem',
          letterSpacing: '0.3em',
          color: '#B8902A',
          width: '60px',
          flexShrink: 0,
        }}>{service.num}</span>

        <span style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(2.8rem, 5vw, 5.5rem)',
          letterSpacing: '0.02em',
          color: isOpen ? '#B8902A' : '#F7F3EE',
          flex: 1,
          transform: isOpen ? 'translateX(12px)' : 'translateX(0)',
          transition: 'color 0.3s, transform 0.4s',
          lineHeight: 1,
        }}>{service.name}</span>

        <div style={{
          width: '44px', height: '44px',
          border: `1px solid ${isOpen ? '#B8902A' : 'rgba(247,243,238,0.2)'}`,
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: isOpen ? '#1A1714' : '#B8902A',
          background: isOpen ? '#B8902A' : 'transparent',
          fontSize: '1.2rem',
          flexShrink: 0,
          transition: 'all 0.4s',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
        }}>+</div>
      </div>

      <div ref={bodyRef} style={{ height: 0, overflow: 'hidden' }}>
        <div
          ref={contentRef}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            paddingBottom: '48px',
            alignItems: 'start',
            opacity: 0,
          }}
        >
          <div>
            <p style={{
              fontSize: '0.88rem',
              lineHeight: 1.9,
              fontWeight: 300,
              color: 'rgba(247,243,238,0.55)',
              marginBottom: '28px',
            }}>{service.description}</p>

            <ul style={{ listStyle: 'none' }}>
              {service.features.map((feature, i) => (
                <li key={i} style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  color: 'rgba(247,243,238,0.42)',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(247,243,238,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}>
                  <span style={{
                    display: 'inline-block',
                    width: '20px', height: '1px',
                    background: '#B8902A',
                    flexShrink: 0,
                  }} />
                  {feature}
                </li>
              ))}
            </ul>

            <a href="#contact" style={{
              display: 'inline-block',
              marginTop: '28px',
              fontSize: '0.6rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              background: '#B8902A',
              color: '#1A1714',
              padding: '13px 32px',
              fontWeight: 600,
            }}>
              Get Started →
            </a>
          </div>

          <div style={{
            width: '100%', height: '280px',
            backgroundImage: `url(${service.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'saturate(0.85) brightness(0.85)',
          }} />
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const [openIndex, setOpenIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {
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

        const rows = sectionRef.current?.querySelectorAll('.svc-row')
        if (rows) {
          gsap.fromTo(rows,
            { x: -40, opacity: 0 },
            {
              x: 0, opacity: 1,
              duration: 0.8, stagger: 0.1, ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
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
      id="services"
      style={{
        background: '#0F0D0A',
        padding: 'clamp(80px, 10vw, 140px) clamp(20px, 5vw, 60px)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div ref={titleRef} style={{ marginBottom: '72px' }}>
          <span style={{
            fontSize: '0.58rem',
            letterSpacing: '0.48em',
            textTransform: 'uppercase',
            color: '#B8902A',
            marginBottom: '16px',
            display: 'block',
          }}>What We Offer</span>
          <h2 style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
            fontWeight: 300,
            color: '#F7F3EE',
            lineHeight: 1.1,
          }}>
            How can we<br />
            <em style={{ fontStyle: 'italic', color: '#B8902A' }}>serve you?</em>
          </h2>
        </div>

        {SERVICES.map((service, index) => (
          <div key={service.num} className="svc-row">
            <ServiceRow
              service={service}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          </div>
        ))}

        <div style={{ borderBottom: '1px solid rgba(247,243,238,0.08)' }} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .svc-row [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}