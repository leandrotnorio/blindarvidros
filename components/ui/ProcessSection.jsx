import Reveal from './Reveal'

const etapas = [
  {
    numero: 'I',
    titulo: 'Conversa inicial',
    texto: 'Entendemos o projeto, o ambiente e o resultado que você espera.',
  },
  {
    numero: 'II',
    titulo: 'Visita e medição',
    texto: 'Medidas precisas no local, para que cada peça seja fabricada sob medida.',
  },
  {
    numero: 'III',
    titulo: 'Projeto e fabricação',
    texto: 'Especificação do vidro, das ferragens e do acabamento, com aprovação antes da produção.',
  },
  {
    numero: 'IV',
    titulo: 'Instalação e garantia',
    texto: 'Equipe especializada instala, confere e entrega com garantia estendida.',
  },
]

export default function ProcessSection() {
  return (
    <section id="processo" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <Reveal className="mb-14 flex max-w-2xl flex-col gap-5">
          <div className="eyebrow">Processo</div>
          <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] [text-wrap:balance] md:text-6xl">
            Do primeiro contato à entrega, sem surpresas.
          </h2>
        </Reveal>

        <ol className="grid border-t border-prata sm:grid-cols-2 lg:grid-cols-4">
          {etapas.map((etapa, index) => (
            <Reveal
              as="li"
              key={etapa.numero}
              delay={index * 100}
              className="flex flex-col gap-4 pb-4 pr-8 pt-9"
            >
              <span className="font-display text-6xl font-normal italic leading-none text-champagne">
                {etapa.numero}
              </span>
              <h3 className="font-display text-[26px] font-medium leading-tight">{etapa.titulo}</h3>
              <p className="text-[15px] leading-relaxed text-carvao/80">{etapa.texto}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
