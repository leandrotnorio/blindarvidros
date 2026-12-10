import './globals.css'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import Navbar from '../components/ui/Navbar.jsx'
import Footer from '../components/ui/Footer.jsx'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata = {
  title: 'Blindar Vidros | Engenharia em vidros',
  description:
    'Projetos em vidro de alto padrão para residências e empreendimentos. Mais de 36 anos de experiência, instalação profissional e conformidade com as normas de segurança.',
  icons: {
    icon: '/blindarsemfundo.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" className={`box-border ${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-mineral font-sans text-grafite antialiased">
        <Navbar />

        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
