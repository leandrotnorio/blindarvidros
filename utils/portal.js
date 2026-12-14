// Endereço do portal do cliente (sistema BLINDAR OS).
// Definido na Vercel em NEXT_PUBLIC_PORTAL_URL, por exemplo:
// https://portal.blindarvidros.com.br
const base = (process.env.NEXT_PUBLIC_PORTAL_URL || '').replace(/\/+$/, '')

// Link da tela de login do cliente. Vazio enquanto o portal não tiver endereço.
export const portalLoginUrl = base ? `${base}/entrar` : ''
