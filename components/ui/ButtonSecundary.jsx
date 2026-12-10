// Botão de envio de formulário
export default function ButtonSecundary({ children = 'Enviar', className = '', ...props }) {
  return (
    <button type="submit" className={`btn btn-azul w-full ${className}`} {...props}>
      {children}
    </button>
  )
}
