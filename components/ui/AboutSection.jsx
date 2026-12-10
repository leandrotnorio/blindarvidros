import Reveal from './Reveal'

const pilares = [
  {
    titulo: 'Qualidade certificada',
    texto: 'Trabalhamos apenas com vidros certificados e que atendem todas as normas de segurança.',
  },
  {
    titulo: 'Equipe especializada',
    texto: 'Profissionais altamente capacitados e com vasta experiência no mercado.',
  },
  {
    titulo: 'Garantia estendida',
    texto: 'Oferecemos garantia estendida em todos os nossos produtos e serviços.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-gradient-to-b from-azul to-[#0F3350] text-mineral">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <Reveal className="flex flex-col gap-6">
          <div className="eyebrow eyebrow-gold">Sobre nós</div>
          <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] [text-wrap:balance] md:text-6xl">
            Excelência em soluções de vidro há mais de 36 anos.
          </h2>
          <p className="text-lg leading-relaxed text-prata">
            A <strong className="font-semibold text-white">Blindar Vidros</strong> é especializada em
            fornecer soluções completas em vidro para projetos residenciais e comerciais. Nossa equipe
            altamente qualificada trabalha com os mais modernos equipamentos e técnicas do mercado.
          </p>
          <p className="text-lg leading-relaxed text-prata">
            Nosso compromisso é oferecer produtos de alta qualidade, com design inovador e instalação
            profissional, garantindo a satisfação total de nossos clientes.
          </p>
        </Reveal>

        <ul className="flex flex-col border-t border-champagne/50">
          {pilares.map((pilar, index) => (
            <Reveal
              as="li"
              key={pilar.titulo}
              delay={index * 120}
              className="flex flex-col gap-2 border-b border-prata/25 py-8"
            >
              <h3 className="font-display text-[28px] font-medium leading-tight text-white">
                {pilar.titulo}
              </h3>
              <p className="text-[15px] leading-relaxed text-prata">{pilar.texto}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
