import Link from 'next/link'
import { CircleUserRound } from 'lucide-react'
import ButtonPrimary from '@/components/ui/Buttonprimary'

export const metadata = {
  title: 'Área do cliente | Blindar Vidros',
  description: 'Acompanhe orçamentos, propostas e o andamento da sua obra com a Blindar Vidros.',
}

// Aparece enquanto o portal do cliente não tem endereço publicado.
export default function AreaDoClientePage() {
  return (
    <section className="bg-[radial-gradient(900px_520px_at_82%_38%,rgba(200,205,210,0.55),rgba(244,241,235,0)_70%)] bg-mineral">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center gap-7 px-6 pb-20 pt-32 lg:pt-40">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-grafite text-champagne">
          <CircleUserRound size={28} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <div className="eyebrow">Área do cliente</div>
        <h1 className="font-display text-[40px] font-normal leading-[1.05] tracking-[-0.02em] text-grafite md:text-[56px]">
          Seu projeto em vidro, <em className="italic text-azul">acompanhado de perto.</em>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-carvao/80">
          Em breve, você vai solicitar orçamentos, aprovar propostas e acompanhar cada etapa da
          sua obra por aqui. Enquanto isso, nossa equipe atende você pelo WhatsApp.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonPrimary>Falar com a equipe</ButtonPrimary>
          <Link href="/" className="btn btn-ghost">
            Voltar ao site
          </Link>
        </div>
      </div>
    </section>
  )
}
