import Reveal from './Reveal'

const numeros = [
  { valor: '36+', rotulo: 'Anos de experiência' },
  { valor: '500+', rotulo: 'Projetos concluídos' },
  { valor: '450+', rotulo: 'Clientes atendidos' },
  { valor: '98%', rotulo: 'Taxa de satisfação' },
]

export default function StatsSection() {
  return (
    <section className="border-y border-prata bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {numeros.map((item, index) => (
          <Reveal
            key={item.rotulo}
            delay={index * 90}
            className="flex flex-col gap-2 border-b border-r border-prata/60 px-6 py-10 transition-colors duration-500 hover:bg-mineral lg:border-b-0"
          >
            <span className="font-display text-5xl font-normal leading-none text-azul md:text-6xl">
              {item.valor}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-carvao/70 md:text-xs">
              {item.rotulo}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
