// Endereço do portal do cliente (sistema BLINDAR OS).
// Definido na Vercel em NEXT_PUBLIC_PORTAL_URL, por exemplo:
// https://portal.blindarvidros.com.br
const base = (process.env.NEXT_PUBLIC_PORTAL_URL || '').replace(/\/+$/, '')

// Com o portal configurado, leva ao login. Sem ele, leva à página
// "Área do cliente" do próprio site, que avisa que o acesso está chegando.
export const portalLoginUrl = base ? `${base}/entrar` : '/area-do-cliente'
