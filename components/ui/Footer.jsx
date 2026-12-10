import Link from 'next/link'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-carvao px-6 py-16 text-prata">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Marca */}
        <div className="flex flex-col gap-4">
          <p className="font-display text-2xl font-semibold uppercase tracking-[0.16em] text-mineral">
            Blindar <span className="text-champagne">Vidros</span>
          </p>
          <p className="max-w-xs text-sm leading-relaxed">
            Soluções em vidro com qualidade e excelência há mais de 36 anos no mercado.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Navegação</h3>
          <ul className="space-y-1 text-sm">
            {[
              ['Início', '#topo'],
              ['Serviços', '#services'],
              ['Projetos', '#projetos'],
              ['Sobre nós', '#about'],
              ['Contato', '#contato'],
            ].map(([nome, href]) => (
              <li key={nome}>
                <Link href={href} className="inline-flex min-h-[36px] items-center transition-colors hover:text-white">
                  {nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Serviços */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Serviços</h3>
          <ul className="space-y-2 text-sm">
            <li>Janelas e Portas</li>
            <li>Box para Banheiro</li>
            <li>Espelhos</li>
            <li>Guarda-Corpos</li>
            <li>Vidros Especiais</li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-champagne">Contato</h3>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li>(15) 99753-3257</li>
            <li>(11) 97448-1546</li>
            <li className="break-words">contato@blindarvidros.com.br</li>
            <li>
              Av. Paulista, 1000
              <br />
              São Paulo - SP, 01310-100
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-prata/20 pt-6 text-center text-sm text-prata/70">
        © {ano} Blindar Vidros. Todos os direitos reservados.
      </div>
    </footer>
  )
}
