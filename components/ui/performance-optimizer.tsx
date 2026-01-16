"use client"

import { useEffect, useState } from "react"

export function PerformanceOptimizer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Optimize images loading
    const images = document.querySelectorAll('img[data-src]')
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement
            img.src = img.dataset.src!
            img.removeAttribute('data-src')
            imageObserver.unobserve(img)
          }
        })
      },
      { rootMargin: '50px' }
    )

    images.forEach((img) => imageObserver.observe(img))

    // Preload critical resources
    const criticalLinks = [
      { href: '/courses', as: 'page' },
      { href: '/about', as: 'page' },
      { href: '/contact', as: 'page' },
    ]

    criticalLinks.forEach(({ href, as }) => {
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.href = href
      if (as) link.as = as
      document.head.appendChild(link)
    })

    // Add loading states
    setIsVisible(true)

    return () => {
      imageObserver.disconnect()
    }
  }, [])

  return null
}
