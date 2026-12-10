import PrimarySetion from '@/components/ui/SectionPrimary.jsx'
import StatsSection from '@/components/ui/StatsSection.jsx'
import CustomersSection from '@/components/ui/CustomersSection.jsx'
import ServicosSection from '@/components/ui/ServicesSection.jsx'
import ProjetosSection from '@/components/ui/ProjectsSection.jsx'
import ProcessSection from '@/components/ui/ProcessSection.jsx'
import AboutSection from '@/components/ui/AboutSection.jsx'
import ContactSection from '@/components/ui/ContactSection.jsx'

export default function HomePage() {
  return (
    <>
      {/* Abertura */}
      <PrimarySetion />
      {/* Números da empresa */}
      <StatsSection />
      {/* Principais clientes */}
      <CustomersSection />
      {/* Serviços */}
      <ServicosSection />
      {/* Projetos, com filtro */}
      <ProjetosSection />
      {/* Como trabalhamos */}
      <ProcessSection />
      {/* Sobre a empresa */}
      <AboutSection />
      {/* Contato e orçamento */}
      <ContactSection />
    </>
  )
}
