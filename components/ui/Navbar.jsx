'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import ButtonPrimary from './Buttonprimary'
import PortalLoginLink from './PortalLoginLink'
import Image from 'next/image'

const navigation = [
  { name: 'Serviços', href: '/#services' },
  { name: 'Projetos', href: '/#projetos' },
  { name: 'Processo', href: '/#processo' },
  { name: 'Sobre', href: '/#about' },
  { name: 'Contato', href: '/#contato' },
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
      className={`fixed inset-x-0 top-0 z-40 border-b border-prata bg-grafite backdrop-blur-md transition-transform duration-500 ${
        showNavbar ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-6">
        {/* Logo */}
        <Link href="/#topo" aria-label="Blindar Vidros, início" className="flex items-center gap-3">
          {/* Altura fixa menor que a barra (72 px): a logo fica centralizada, com folga */}
          <Image
            src="/blindarsemfundo.png"
            alt="Blindar Vidros"
            width={2141}
            height={734}
            priority
            sizes="(min-width: 768px) 180px, 130px"
            className="h-11 w-auto md:h-[60px]"
          />
        </Link>

        {/* Menu desktop */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative inline-block py-3 text-sm tracking-wide text-prata transition-colors hover:text-azul after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-500 hover:after:scale-x-100"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <PortalLoginLink />
          <ButtonPrimary className="!min-h-[46px] !px-6 !text-xs">Solicitar orçamento</ButtonPrimary>
        </div>

        {/* Celular: acesso do cliente ao lado do botão do menu */}
        <div className="flex items-center gap-1 md:hidden">
          <PortalLoginLink className="w-11" />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center text-prata"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menu no celular */}
      <div
        className={`overflow-hidden bg-grafite transition-[max-height] duration-500 md:hidden ${
          menuOpen ? 'max-h-[460px] border-t border-prata' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-2" aria-label="Menu móvel">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-prata/70 py-4 font-display text-2xl text-champagne transition-colors hover:text-prata"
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
