import ButtonPrimary from './Buttonprimary'
import HeroArt from './HeroArt'

const destaques = [
  'Mais de 36 anos de experiência',
  'Acabamento impecável',
  'Instalação profissional',
  'Conformidade com as normas de segurança',
]

export default function PrimarySetion() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[radial-gradient(900px_520px_at_82%_38%,rgba(200,205,210,0.55),rgba(244,241,235,0)_70%)] bg-mineral"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-40">
        <div className="flex flex-col gap-7 lg:col-span-7">
          <div className="eyebrow">Arquitetura em vidros · São Paulo</div>

          <h1 className="font-display text-[44px] font-normal leading-[1] tracking-[-0.02em] text-grafite [text-wrap:balance] md:text-[68px] lg:text-[88px]">
            O vidro como <em className="italic text-azul">obra de arquitetura.</em>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-carvao/80">
            Qualidade, segurança e design para transformar seus ambientes com elegância e
            sofisticação. Projetamos, fabricamos e instalamos vidro para quem não aceita improviso.
          </p>

          <ul className="grid max-w-xl gap-x-8 gap-y-3 text-[15px] text-carvao sm:grid-cols-2">
            {destaques.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-[11px] h-px w-5 shrink-0 bg-champagne" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <ButtonPrimary>Solicitar projeto exclusivo</ButtonPrimary>
            <ButtonPrimary href="#projetos" variant="ghost">
              Ver projetos
            </ButtonPrimary>
          </div>
          <p className="text-sm text-carvao/70">Resposta em até 24 horas.</p>
        </div>

        <div className="lg:col-span-5">
          <HeroArt />
        </div>
      </div>
    </section>
  )
}
