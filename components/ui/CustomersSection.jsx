import Image from 'next/image'

const clientes = [
  { nome: "Itaú", imagem: '/itaulogo.avif' },
  { nome: 'Carrefour', imagem: '/carrefourlogo.svg' },
  { nome: 'Riachuelo', imagem: '/riachuelo.svg' },
  { nome: "Habib's", imagem: '/habibslogo.svg' },
  { nome: 'O Boticário', imagem: '/o-boticario.svg' },
  { nome: 'World Tennis', imagem: '/worldtennis.png' },
]

function Logos({ oculto = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={oculto || undefined}>
      {clientes.map((cliente) => (
        <div key={cliente.nome} className="flex h-16 w-44 shrink-0 items-center justify-center px-6">
          <Image
            src={cliente.imagem}
            alt={oculto ? '' : cliente.nome}
            width={120}
            height={48}
            className="h-11 w-auto object-contain opacity-70 mix-blend-multiply grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
          />
        </div>
      ))}
    </div>
  )
}

export default function CustomersSection() {
  return (
    <section className="overflow-hidden bg-prata" aria-label="Principais clientes">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.26em] text-grafite">
          Empresas que já atendemos
        </p>
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap">
            <Logos />
            <Logos oculto />
          </div>
        </div>
      </div>
    </section>
  )
}
