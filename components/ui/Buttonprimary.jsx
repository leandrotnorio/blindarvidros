import { whatsappLink } from '../../utils/whatsapp'

const variantes = {
  azul: 'btn-azul',
  ghost: 'btn-ghost',
  champagne: 'btn-champagne',
}

// Botão que abre o WhatsApp. Aceita outro destino em `href`.
export default function ButtonPrimary({
  children = 'Solicitar orçamento',
  href,
  variant = 'azul',
  className = '',
}) {
  const externo = !href || href.startsWith('http')
  return (
    <a
      href={href || whatsappLink()}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn ${variantes[variant] || variantes.azul} ${className}`}
    >
      {children}
    </a>
  )
}
