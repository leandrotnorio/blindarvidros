'use client'

import Image from 'next/image'
import { useRef } from 'react'

// Composição de vidros em camadas que acompanha o movimento do mouse
export default function HeroArt() {
  const tiltRef = useRef(null)

  function handleMove(event) {
    const el = tiltRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateY(${(px * 14).toFixed(1)}deg) rotateX(${(-py * 10).toFixed(1)}deg)`
  }

  function handleLeave() {
    if (tiltRef.current) tiltRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
  }

  return (
    <div
      className="mx-auto w-full max-w-[480px] [perspective:1200px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="animate-float motion-reduce:animate-none">
        <div
          ref={tiltRef}
          className="relative aspect-[4/5] w-full transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        >
          {/* painel azul ao fundo */}
          <div className="absolute bottom-[4%] left-0 top-[10%] w-[60%] bg-gradient-to-b from-azul to-[#0E2E44] shadow-[0_40px_70px_-30px_rgba(18,61,90,0.7)]" />

          {/* foto principal */}
          <div className="absolute right-0 top-0 h-[84%] w-[78%] overflow-hidden border border-champagne bg-prata shadow-[0_30px_60px_-30px_rgba(23,26,29,0.5)] [transform:translateZ(40px)]">
            <Image
              src="/imgs/img-1.jpg"
              alt="Fachada de vidro de um edifício contemporâneo"
              fill
              priority
              sizes="(min-width: 1024px) 380px, 70vw"
              className="object-cover object-[45%_50%]"
            />
            <div className="glass-sheen animate-sheen motion-reduce:animate-none" />
          </div>

          {/* vidro fosco à frente */}
          <div className="absolute bottom-[3%] right-[2%] h-[34%] w-[44%] overflow-hidden border border-champagne bg-white/40 backdrop-blur-md shadow-[0_40px_70px_-34px_rgba(23,26,29,0.5)] [transform:translateZ(90px)]">
            <div
              className="glass-sheen animate-sheen motion-reduce:animate-none"
              style={{ animationDelay: '-3s' }}
            />
          </div>

          {/* ficha técnica */}
          <div className="absolute bottom-0 left-0 w-[52%] bg-grafite px-5 py-4 text-[11px] uppercase leading-[1.8] tracking-[0.16em] text-prata [transform:translateZ(120px)]">
            <span className="text-champagne">Vidro laminado</span>
            <br />
            Temperado · Sob medida
          </div>
        </div>
      </div>
    </div>
  )
}
