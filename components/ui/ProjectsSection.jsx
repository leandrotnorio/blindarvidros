'use client'

import Image from 'next/image'
import React, { useState } from 'react'

const projetos = [
  {
    titulo: 'Fachada Corporativa',
    categoria: 'Comercial',
    imagem: '/imgs/img-1.jpg',
  },
  {
    titulo: 'Portas de Vidro Escritório',
    categoria: 'Comercial',
    imagem: '/imgs/img-janelaseportas.jpg',
  },
  {
    titulo: 'Box Residencial',
    categoria: 'Residencial',
    imagem: '/imgs/img-box-banheiros.jpg',
  },
  {
    titulo: 'Escada com Guarda-Corpo',
    categoria: 'Residencial',
    imagem: '/imgs/img-guarda-corpo.jpg',
  },
  {
    titulo: 'Fachada Curva em Vidro',
    categoria: 'Comercial',
    imagem: '/imgs/img-vidros-especiais.jpg',
  },
  {
    titulo: 'Porta de Vidro Residencial',
    categoria: 'Residencial',
    imagem: '/imgs/espelhos.jpg',
  },
]

const filtros = ['Todos', 'Residencial', 'Comercial']

export default function ProjetosSection() {
  const [filtro, setFiltro] = useState('Todos')

  const projetosFiltrados =
    filtro === 'Todos' ? projetos : projetos.filter((p) => p.categoria === filtro)

  return (
    <section id="projetos" className="bg-grafite text-mineral">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-5">
            <div className="eyebrow eyebrow-gold">Projetos</div>
            <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] [text-wrap:balance] md:text-6xl">
              Obras que sustentam o nossa marca.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3" role="group" aria-label="Filtrar projetos">
            {filtros.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFiltro(cat)}
                aria-pressed={filtro === cat}
                className={`min-h-[46px] rounded-sm border px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne ${
                  filtro === cat
                    ? 'border-champagne bg-champagne text-grafite'
                    : 'border-carvao text-mineral hover:border-champagne hover:text-champagne'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projetosFiltrados.map((projeto) => (
            <article
              key={projeto.titulo}
              className="group relative aspect-[4/5] animate-fade-up overflow-hidden border border-carvao bg-carvao transition-colors duration-500 hover:border-champagne/70 motion-reduce:animate-none"
            >
              <Image
                src={projeto.imagem}
                alt={projeto.titulo}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-grafite via-grafite/30 to-transparent" />
              <div className="glass-sheen -left-1/2 !transition-[left] duration-1000 group-hover:!left-[140%] [transform:skewX(-18deg)]" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-7 transition-transform duration-500 group-hover:-translate-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
                  {projeto.categoria}
                </span>
                <h3 className="font-display text-[28px] font-medium leading-tight text-white">
                  {projeto.titulo}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-2 h-px w-10 bg-champagne transition-all duration-500 group-hover:w-24"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
