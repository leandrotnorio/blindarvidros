import { CircleUserRound } from 'lucide-react'
import { portalLoginUrl } from '../../utils/portal'

// Ícone de acesso ao portal do cliente, ao lado do menu.
// Só aparece quando o endereço do portal está configurado.
export default function PortalLoginLink({ className = '', onClick }) {
  if (!portalLoginUrl) return null

  return (
    <a
      href={portalLoginUrl}
      onClick={onClick}
      aria-label="Área do cliente: entrar"
      title="Área do cliente"
      className={`group flex h-11 items-center justify-center gap-2 text-prata transition-colors hover:text-champagne ${className}`}
    >
      <CircleUserRound size={24} strokeWidth={1.6} aria-hidden="true" />
      <span className="hidden text-xs uppercase tracking-[0.14em] lg:inline">Área do cliente</span>
    </a>
  )
}
