import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import AboutStatementBoxes from "@/components/sections/about/AboutStatementBoxes";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";

export default function ContactoPage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-Contacto" data-section="hero">
        <HeroGlyphField
          title="Contacto K4Y Group"
          description="Fale connosco para soluções de Real Estate ou para reservar o seu módulo de Self Storage em Faro."
          primaryButton={{
            text: "Enviar Mensagem",
            href: "#form"
          }}
          secondaryButton={{
            text: "Falar no WhatsApp",
            href: "https://wa.me/351910000000"
          }}
          introDelay={0.2}
        />
      </div>

      <div id="info" data-webild-section="AboutStatementBoxes" data-webild-section-id="AboutStatementBoxes-Contacto" data-section="about">
        <AboutStatementBoxes
          number="01"
          label="CONTACTOS"
          title="Canais de Atendimento"
          tag="Faro, Algarve"
          description="A nossa equipa está disponível para atender investidores, parceiros e clientes de Self Storage."
          body="Visite-nos em Faro ou entre em contacto pelos nossos canais diretos para obter informações detalhadas sobre serviços imobiliários ou arrendamento de boxes de armazenamento."
          items={[
            {
              title: "E-mail Direto",
              value: "geral@k4ygroup.pt",
              description: "Resposta rápida para esclarecimento de dúvidas e orçamentos."
            },
            {
              title: "Telefone / WhatsApp",
              value: "73-8724-49",
              description: "Atendimento direto de Segunda a Sexta, das 09h00 às 18h00."
            },
            {
              title: "Localização Sede",
              value: "Faro, Portugal",
              description: "Sede estratégica no coração da região do Algarve."
            }
          ]}
        />
      </div>

      <div id="form" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-Contacto" data-section="contact">
        <ContactFormPhoto
          index="02"
          tag="Contacto Direto"
          title="Formulário de Contacto"
          topics={[
            "Real Estate",
            "Self Storage",
            "Parcerias Estratégicas",
            "Informações Gerais"
          ]}
          buttonText="Enviar Mensagem"
          successText="Mensagem enviada com sucesso. A equipa do K4Y Group responderá em breve."
          imageSrc="https://img.b2bpic.net/free-photo/hands-engineer-working-blueprint-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-697.jpg"
          imageAlt="Contacto K4Y Group em Faro"
          labels={{
            firstName: "Nome *",
            lastName: "Apelido *",
            email: "Email *",
            company: "Empresa",
            message: "Mensagem *",
            topic: "Assunto *"
          }}
          placeholders={{
            firstName: "O seu nome",
            lastName: "O seu apelido",
            company: "Nome da empresa (se aplicável)",
            message: "Como podemos ajudar no seu investimento ou arrumação em Faro?"
          }}
        />
      </div>
    </>
  );
}
