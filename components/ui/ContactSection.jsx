'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import ButtonSecundary from './ButtonSecundary'
import { whatsappLink } from '../../utils/whatsapp'

const informacoes = [
  {
    icone: Phone,
    titulo: 'Telefones',
    linhas: [
      { texto: '(15) 99753-3257', href: 'tel:+5515997533257' },
      { texto: '(11) 97448-1546', href: 'tel:+5511974481546' },
    ],
  },
  {
    icone: Mail,
    titulo: 'E-mail',
    linhas: [
      { texto: 'contato@blindarvidros.com.br', href: 'mailto:contato@blindarvidros.com.br' },
      { texto: 'vendas@blindarvidros.com.br', href: 'mailto:vendas@blindarvidros.com.br' },
    ],
  },
  {
    icone: MapPin,
    titulo: 'Endereço',
    linhas: [{ texto: 'Av. Paulista, 1000' }, { texto: 'São Paulo - SP, 01310-100' }],
  },
  {
    icone: Clock,
    titulo: 'Horário de atendimento',
    linhas: [{ texto: 'Segunda a sexta: 8h às 18h' }, { texto: 'Sábado: 8h às 12h' }],
  },
]

const vazio = { nome: '', telefone: '', email: '', mensagem: '' }

export default function ContactSection() {
  const [dados, setDados] = useState(vazio)

  function atualizar(campo) {
    return (event) => setDados((atual) => ({ ...atual, [campo]: event.target.value }))
  }

  // Monta a mensagem e abre uma conversa no WhatsApp
  function enviar(event) {
    event.preventDefault()
    const linhas = [
      'Olá, gostaria de solicitar um orçamento com a Blindar Vidros.',
      `Nome: ${dados.nome}`,
      `Telefone: ${dados.telefone}`,
    ]
    if (dados.email) linhas.push(`E-mail: ${dados.email}`)
    if (dados.mensagem) linhas.push(`Projeto: ${dados.mensagem}`)
    window.open(whatsappLink(linhas.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contato" className="bg-mineral">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:gap-14 lg:py-32">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="eyebrow">Contato</div>
          <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] [text-wrap:balance] md:text-6xl">
            Conte-nos sobre o seu projeto.
          </h2>
          <p className="text-lg leading-relaxed text-carvao/80">
            Solicite um orçamento sem compromisso. Nossa equipe retorna em até 24 horas.
          </p>

          <dl className="mt-4 grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
            {informacoes.map((info) => {
              const Icone = info.icone
              return (
                <div key={info.titulo} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-champagne text-azul"
                  >
                    <Icone size={18} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <dt className="mb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-azul">
                      {info.titulo}
                    </dt>
                    {info.linhas.map((linha) => (
                      <dd key={linha.texto} className="break-words leading-relaxed text-grafite">
                        {linha.href ? (
                          <a href={linha.href} className="hover:text-azul hover:underline">
                            {linha.texto}
                          </a>
                        ) : (
                          linha.texto
                        )}
                      </dd>
                    ))}
                  </div>
                </div>
              )
            })}
          </dl>
        </div>

        <form
          onSubmit={enviar}
          className="flex flex-col gap-5 border border-prata border-t-[3px] border-t-champagne bg-white p-7 shadow-[0_40px_70px_-50px_rgba(23,26,29,0.5)] md:p-10 lg:col-span-7"
        >
          <h3 className="font-display text-3xl font-medium">Solicite seu orçamento</h3>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="nome" className="text-xs font-bold uppercase tracking-[0.14em] text-carvao">
                Nome completo
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                required
                autoComplete="name"
                placeholder="Seu nome"
                value={dados.nome}
                onChange={atualizar('nome')}
                className="field"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="telefone" className="text-xs font-bold uppercase tracking-[0.14em] text-carvao">
                Telefone
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(11) 99999-9999"
                value={dados.telefone}
                onChange={atualizar('telefone')}
                className="field"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.14em] text-carvao">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              value={dados.email}
              onChange={atualizar('email')}
              className="field"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="mensagem" className="text-xs font-bold uppercase tracking-[0.14em] text-carvao">
              Sobre o projeto
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={4}
              placeholder="Tipo de vidro, ambiente, medidas aproximadas e prazo"
              value={dados.mensagem}
              onChange={atualizar('mensagem')}
              className="field resize-y"
            />
          </div>

          <ButtonSecundary>Enviar pelo WhatsApp</ButtonSecundary>
          <p className="text-[13px] leading-relaxed text-carvao/70">
            Ao enviar, abrimos uma conversa no WhatsApp com os dados preenchidos.
          </p>
        </form>
      </div>
    </section>
  )
}
