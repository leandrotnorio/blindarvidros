import Image from 'next/image'
import Reveal from './Reveal'
import { whatsappLink } from '../../utils/whatsapp'

const servicos = [
  {
    titulo: 'Janelas e Portas',
    descricao: 'Janelas e portas de vidro temperado com design moderno e alta durabilidade.',
    imagem: '/imgs/img-janelaseportas.jpg',
  },
  {
    titulo: 'Box para Banheiro',
    descricao: 'Box de vidro temperado para banheiros com diferentes modelos e acabamentos.',
    imagem: '/imgs/img-box-banheiros.jpg',
  },
  {
    titulo: 'Espelhos',
    descricao: 'Espelhos decorativos e funcionais com corte personalizado para qualquer ambiente.',
    imagem: '/imgs/espelhos.jpg',
  },
  {
    titulo: 'Guarda-Corpos',
    descricao: 'Guarda-corpos de vidro temperado para sacadas, escadas e mezaninos.',
    imagem: '/imgs/img-guarda-corpo.jpg',
  },
  {
    titulo: 'Vidros Especiais',
    descricao: 'Vidros laminados, temperados, fumê, bronze e espelhados.',
    imagem: '/imgs/img-vidros-especiais.jpg',
  },
  {
    titulo: 'Projetos Personalizados',
    descricao: 'Desenvolvimento de projetos sob medida para residências e empresas.',
    imagem: '/imgs/img-personalisados.jpg',
  },
]

export default function ServicosSection() {
  return (
    <section id="services" className="bg-mineral">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <Reveal className="mb-14 flex max-w-2xl flex-col gap-5">
          <div className="eyebrow">Serviços</div>
          <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] [text-wrap:balance] md:text-6xl">
            Cada peça é calculada para a sua obra.
          </h2>
          <p className="text-lg leading-relaxed text-carvao/80">
            Oferecemos uma ampla gama de soluções em vidro para atender todas as suas necessidades,
            com o mesmo rigor técnico em cada detalhe.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico, index) => (
            <Reveal
              as="article"
              key={servico.titulo}
              delay={(index % 3) * 100}
              className="group relative flex flex-col overflow-hidden border border-prata/70 bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(23,26,29,0.4)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-prata">
                <Image
                  src={servico.imagem}
                  alt={servico.titulo}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="glass-sheen -left-1/2 !animate-none !transition-[left] duration-1000 group-hover:!left-[140%] [transform:skewX(-18deg)]" />
              </div>

              <div className="flex flex-1 flex-col gap-4 p-7 pb-8">
                <h3 className="font-display text-[28px] font-medium leading-tight">{servico.titulo}</h3>
                <p className="flex-1 text-[15px] leading-relaxed text-carvao/80">{servico.descricao}</p>
                <a
                  href={whatsappLink(`Olá, gostaria de um orçamento de ${servico.titulo} com a Blindar Vidros.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-azul"
                >
                  Pedir orçamento
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-7 right-7 h-0.5 origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
