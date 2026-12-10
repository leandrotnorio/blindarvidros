'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import ButtonPrimary from './Buttonprimary'

const navigation = [
  { name: 'Serviços', href: '#services' },
  { name: 'Projetos', href: '#projetos' },
  { name: 'Processo', href: '#processo' },
  { name: 'Sobre', href: '#about' },
  { name: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const headerRef = useRef(null)
  const lastScrollY = useRef(0)

  // Esconde ao rolar para baixo e volta ao rolar para cima
  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY

      if (menuOpen) setMenuOpen(false)

      if (currentY > lastScrollY.current && currentY > 80) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  // Fecha o menu ao clicar fora
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuOpen && headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 border-b border-prata bg-mineral/90 backdrop-blur-md transition-transform duration-500 ${
        showNavbar ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-6">
        {/* Logo */}
        <Link href="#topo" aria-label="Blindar Vidros, início" className="flex items-center gap-3">
          <span aria-hidden="true" className="relative block h-7 w-7 border border-azul">
            <span className="absolute inset-0 bg-[linear-gradient(135deg,transparent_48%,#C6B38A_49%,#C6B38A_52%,transparent_53%)]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[22px] font-semibold uppercase tracking-[0.16em] text-grafite">
              Blindar
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.5em] text-azul">
              Vidros
            </span>
          </span>
        </Link>

        {/* Menu desktop */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative inline-block py-3 text-sm tracking-wide text-carvao transition-colors hover:text-azul after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-500 hover:after:scale-x-100"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonPrimary className="!min-h-[46px] !px-6 !text-xs">Solicitar orçamento</ButtonPrimary>
        </div>

        {/* Botão do menu no celular */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center text-grafite md:hidden"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menu no celular */}
      <div
        className={`overflow-hidden bg-mineral transition-[max-height] duration-500 md:hidden ${
          menuOpen ? 'max-h-[460px] border-t border-prata' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-2" aria-label="Menu móvel">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-prata/70 py-4 font-display text-2xl text-grafite"
            >
              {item.name}
            </Link>
          ))}
          <ButtonPrimary className="mt-6 w-full">Solicitar orçamento</ButtonPrimary>
        </nav>
      </div>
    </header>
  )
}
