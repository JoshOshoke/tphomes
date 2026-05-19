'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { client } from '../sanity/client'
import { featuredPropertiesQuery } from '../sanity/queries'
import imageUrlBuilder from '@sanity/image-url'

gsap.registerPlugin(ScrollTrigger)

const builder = imageUrlBuilder(client)
function urlFor(source) {
  return builder.image(source)
}

const FALLBACK_PROPERTIES = [
  {
    _id: '1',
    title: 'Comfort Haven',
    location: 'Katampe Extension, Abuja',
    price: '₦350M',
    status: 'available',
    bedrooms: 5, bathrooms: 6, sqm: 600, garage: 4,
    slug: { current: 'comfort-haven' },
    mainImage: null,
    fallbackImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=85',
  },
  {
    _id: '2',
    title: 'Guzape Luxury Villas',
    location: 'Guzape, Abuja',
    price: '₦210M',
    status: 'available',
    bedrooms: 4, bathrooms: 4, sqm: 500, garage: 2,
    slug: { current: 'guzape-luxury-villas' },
    mainImage: null,
    fallbackImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=85',
  },
  {
    _id: '3',
    title: 'Zanzibar Estate',
    location: 'Katampe Extension, Abuja',
    price: '₦150M',
    status: 'available',
    bedrooms: 4, bathrooms: 3, sqm: 500, garage: 2,
    slug: { current: 'zanzibar-estate' },
    mainImage: null,
    fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=85',
  },
  {
    _id: '4',
    title: 'Hutu Royal Polo Resort',
    location: 'Guzape, Abuja',
    price: '₦210M',
    status: 'available',
    bedrooms: 4, bathrooms: 4, sqm: 500, garage: 2,
    slug: { current: 'hutu-royal-polo' },
    mainImage: null,
    fallbackImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=85',
  },
  {
    _id: '5',
    title: 'Lagos Collection',
    location: 'Lekki · VI · Ikoyi',
    price: 'Register Interest',
    status: 'coming-soon',
    bedrooms: null, bathrooms: null, sqm: null, garage: null,
    slug: { current: 'lagos-collection' },
    mainImage: null,
    fallbackImage: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=85',
  },
]

function PropertyCard({ property, isFeatured }) {
  const [hovered, setHovered] = useState(false)

  const imageUrl = property.mainImage
    ? urlFor(property.mainImage).width(800).url()
    : property.fallbackImage

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#141414',
        width: '100%',
        height: '100%',
        minHeight: isFeatured ? '500px' : '280px',
        cursor: 'none',
      }}
    >
      {/* Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.5s',
        transform: hovered ? 'scale(1.07)' : 'scale(1)',
        filter: hovered
          ? 'brightness(0.35) saturate(0.6)'
          : 'brightness(0.62) saturate(0.85)',
      }} />

      {/* Gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(8,8,8,0.97) 0%, rgba(8,8,8,0.15) 60%, transparent 100%)',
      }} />

      {/* Status — on hover */}
      <div style={{
        position: 'absolute', top: '16px', left: '16px',
        fontSize: '0.5rem',
        letterSpacing: '0.35em',
        textTransform: 'uppercase',
        color: property.status === 'coming-soon'
          ? 'rgba(247,243,238,0.5)' : '#B8902A',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateY(0)' : 'translateY(8px)',
        transition: 'all 0.4s ease',
      }}>
        {property.status === 'coming-soon' ? 'Coming Soon' :
          property.status === 'sold' ? 'Sold' : 'Available'}
      </div>

      {/* Arrow — on hover */}
      <div style={{
        position: 'absolute', top: '16px', right: '16px',
        width: '32px', height: '32px',
        border: '1px solid rgba(184,144,42,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#B8902A', fontSize: '0.9rem',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'rotate(0) scale(1)' : 'rotate(-45deg) scale(0.8)',
        transition: 'all 0.4s ease',
      }}>↗</div>

      {/* Content */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        padding: isFeatured ? '28px' : '20px',
      }}>
        {/* Specs on hover */}
        {(property.bedrooms || property.sqm) && (
          <div style={{
            display: 'flex', gap: '16px',
            marginBottom: '12px',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.4s ease 0.1s',
          }}>
            {property.bedrooms && (
              <div>
                <div style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1rem', color: '#D4AA4A', fontWeight: 600,
                }}>{property.bedrooms}</div>
                <div style={{
                  fontSize: '0.45rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(247,243,238,0.5)',
                }}>Beds</div>
              </div>
            )}
            {property.bathrooms && (
              <div>
                <div style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1rem', color: '#D4AA4A', fontWeight: 600,
                }}>{property.bathrooms}</div>
                <div style={{
                  fontSize: '0.45rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(247,243,238,0.5)',
                }}>Baths</div>
              </div>
            )}
            {property.sqm && (
              <div>
                <div style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1rem', color: '#D4AA4A', fontWeight: 600,
                }}>{property.sqm}</div>
                <div style={{
                  fontSize: '0.45rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(247,243,238,0.5)',
                }}>SQM</div>
              </div>
            )}
            {property.garage && (
              <div>
                <div style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1rem', color: '#D4AA4A', fontWeight: 600,
                }}>{property.garage}</div>
                <div style={{
                  fontSize: '0.45rem', letterSpacing: '0.15em',
                  textTransform: 'uppercase', color: 'rgba(247,243,238,0.5)',
                }}>Garage</div>
              </div>
            )}
          </div>
        )}

        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: isFeatured ? '2rem' : '1.4rem',
          fontWeight: 400, color: '#F7F3EE',
          lineHeight: 1.15, marginBottom: '6px',
        }}>{property.title}</div>

        <div style={{
          fontSize: '0.54rem', letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'rgba(247,243,238,0.42)',
          marginBottom: '10px',
        }}>📍 {property.location}</div>

        <div style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: isFeatured ? '1.5rem' : '1.2rem',
          color: '#D4AA4A',
        }}>{property.price}</div>
      </div>
    </div>
  )
}

export default function Properties() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const gridRef = useRef(null)
  const [properties, setProperties] = useState(FALLBACK_PROPERTIES)

  useEffect(() => {
    client.fetch(featuredPropertiesQuery)
      .then((data) => { if (data && data.length > 0) setProperties(data) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      setTimeout(() => {
        gsap.fromTo(titleRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        )

        const cards = gridRef.current?.querySelectorAll('.prop-card')
        if (cards) {
          gsap.fromTo(cards,
            { y: 80, opacity: 0, rotation: 2 },
            {
              y: 0, opacity: 1, rotation: 0,
              duration: 0.9, ease: 'power3.out', stagger: 0.12,
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              }
            }
          )
        }
      }, 100)
    }, sectionRef)
    return () => ctx.revert()
  }, [properties])

  return (
    <section
      ref={sectionRef}
      id="properties"
      style={{
        background: '#F7F3EE',
        padding: 'clamp(80px, 10vw, 140px) clamp(20px, 5vw, 60px)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Header */}
      <div
        ref={titleRef}
        style={{
          maxWidth: '1240px',
          margin: '0 auto 56px',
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
            marginBottom: '14px',
            display: 'block',
          }}>Available Now</span>
          <h2 style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
            fontWeight: 300,
            color: '#1A1714',
            lineHeight: 1.1,
          }}>
            Our <em style={{ fontStyle: 'italic', color: '#B8902A' }}>finest</em><br />
            residences
          </h2>
        </div>
        <a href="/properties" style={{
          fontSize: '0.58rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: '#B8902A',
          borderBottom: '1px solid rgba(184,144,42,0.4)',
          paddingBottom: '4px',
        }}>
          View All →
        </a>
      </div>

      {/* Desktop Grid */}
      <div
        ref={gridRef}
        className="props-desktop"
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gridTemplateRows: 'auto auto',
          gap: '3px',
        }}
      >
        {properties.slice(0, 5).map((property, index) => (
          <div
            key={property._id}
            className="prop-card"
            style={{
              gridRow: index === 0 ? 'span 2' : 'auto',
            }}
          >
            <PropertyCard
              property={property}
              index={index}
              isFeatured={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Mobile Stack */}
      <div
        className="props-mobile"
        style={{ maxWidth: '1240px', margin: '0 auto', display: 'none' }}
      >
        {properties.slice(0, 5).map((property, index) => (
          <div
            key={property._id}
            className="prop-card"
            style={{ marginBottom: '3px', height: '280px' }}
          >
            <PropertyCard
              property={property}
              index={index}
              isFeatured={false}
            />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{
        maxWidth: '1240px',
        margin: '48px auto 0',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <a href="/properties" style={{
          fontSize: '0.6rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          background: '#1A1714',
          color: '#F7F3EE',
          padding: '15px 44px',
          fontWeight: 600,
        }}>
          View All Properties
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .props-desktop { display: none !important; }
          .props-mobile { display: block !important; }
        }
      `}</style>
    </section>
  )
}