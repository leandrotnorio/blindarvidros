// Número principal de atendimento (WhatsApp), com DDI e DDD
export const WHATSAPP_NUMBER = '5511974481546'

export const MENSAGEM_PADRAO =
  'Olá, gostaria de solicitar um orçamento de vidros com a Blindar Vidros.'

export function whatsappLink(texto = MENSAGEM_PADRAO) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`
}
