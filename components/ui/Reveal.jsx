'use client'

import { useEffect, useRef, useState } from 'react'

// Faz o bloco surgir suavemente quando entra na tela.
// No servidor (e sem JavaScript) o conteúdo já aparece visível.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const ref = useRef(null)
  const [state, setState] = useState('ssr') // ssr | hidden | shown

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState('shown')
      return
    }

    // já está na tela: não esconde
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setState('shown')
      return
    }

    setState('hidden')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown')
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hidden = state === 'hidden'

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: hidden ? '0ms' : `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        hidden ? 'translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
