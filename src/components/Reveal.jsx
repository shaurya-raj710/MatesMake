import { useEffect, useRef, useState } from 'react'

// Gently reveals child content as the user scrolls down the page
export default function Reveal({ children, delayMs = 0, className = '' }) {
  const containerRef = useRef(null)

  // Start visible right away if the browser lacks IntersectionObserver or prefers reduced motion
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    return prefersReduced || !('IntersectionObserver' in window)
  })

  useEffect(() => {
    if (isVisible || !containerRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <div
      ref={containerRef}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
