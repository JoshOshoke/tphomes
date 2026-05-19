'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current

    let mouseX = 0
    let mouseY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0,
      })

      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.15,
        ease: 'power2.out',
      })
    }

    const onMouseEnterLink = () => {
      gsap.to(ring, {
        scale: 2,
        borderColor: '#B8902A',
        duration: 0.3,
      })
      gsap.to(dot, {
        scale: 0,
        duration: 0.3,
      })
    }

    const onMouseLeaveLink = () => {
      gsap.to(ring, {
        scale: 1,
        borderColor: 'rgba(184,144,42,0.5)',
        duration: 0.3,
      })
      gsap.to(dot, {
        scale: 1,
        duration: 0.3,
      })
    }

    window.addEventListener('mousemove', onMouseMove)

    const links = document.querySelectorAll('a, button')
    links.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterLink)
      el.addEventListener('mouseleave', onMouseLeaveLink)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink)
        el.removeEventListener('mouseleave', onMouseLeaveLink)
      })
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '8px', height: '8px',
          background: '#B8902A',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '32px', height: '32px',
          border: '1px solid rgba(184,144,42,0.5)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </>
  )
}