import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import AboutStatementBoxes from "@/components/sections/about/AboutStatementBoxes";
import ServicesPixelBoxes from "@/components/sections/features/ServicesPixelBoxes";
import GalleryGlyphRail from "@/components/sections/gallery/GalleryGlyphRail";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";

export default function RealEstatePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-RE" data-section="hero">
        <HeroGlyphField
          title="Real Estate Algarve"
          description="Desenvolvimento imobiliário sustentável, reabilitação urbana e soluções em Steel Frame em Faro e no Algarve."
          primaryButton={{
            text: "Contactar Equipar",
            href: "/contacto"
          }}
          secondaryButton={{
            text: "Ver Serviços",
            href: "#services"
          }}
          introDelay={0.2}
        />
      </div>

      <div id="about-re" data-webild-section="AboutStatementBoxes" data-webild-section-id="AboutStatementBoxes-RE" data-section="about">
        <AboutStatementBoxes
          number="01"
          label="REAL ESTATE"
          title="K4Y Real Estate Faro"
          tag="Visão & Rigor"
          description="Transformamos oportunidades imobiliárias no Algarve com inovação, rigor técnico e foco na sustentabilidade."
          body="Com sede em Faro, especializamo-nos em soluções imobiliárias completas — desde a aquisição e desenvolvimento de terrenos até à construção moderna com tecnologia Steel Frame e gestão patrimonial de ativos."
          items={[
            {
              title: "Steel Frame",
              value: "Moderno",
              description: "Construção sustentável com alta eficiência energética e rapidez."
            },
            {
              title: "Faro & Algarve",
              value: "100%",
              description: "Conhecimento profundo do mercado e licenciamento local."
            },
            {
              title: "Gestão Integrada",
              value: "360°",
              description: "Acompanhamento completo em todas as fases do projeto."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesPixelBoxes" data-webild-section-id="ServicesPixelBoxes-RE" data-section="services" data-scene>
        <ServicesPixelBoxes
          number="02"
          label="SERVIÇOS"
          title="Áreas de Atuação Imobiliária"
          imageSrc="https://view.k4ygroup.com/__l5e/assets-v1/6384e4c5-3c8c-4d73-8724-49d085a184c2/render-1.jpg"
          imageAlt="Empreendimento imobiliário em Faro"
          items={[
            {
              title: "Desenvolvimento Imobiliário",
              description: "Gestão completa e acompanhamento integral de projetos residenciais e comerciais em Faro.",
              tag: "PROJETOS",
              href: "/contacto"
            },
            {
              title: "Casas & Steel Frame",
              description: "Construção sustentável com tecnologia de estrutura de aço leve, máxima durabilidade e isolamento.",
              tag: "INOVAÇÃO",
              href: "/contacto"
            },
            {
              title: "Gestão Patrimonial",
              description: "Maximização e valorização contínua de ativos imobiliários estratégicos na região algarvia.",
              tag: "GESTÃO",
              href: "/contacto"
            },
            {
              title: "Investimento Imobiliário",
              description: "Identificação e análise de oportunidades de rendimento sólido no mercado imobiliário local.",
              tag: "INVESTIMENTO",
              href: "/contacto"
            },
            {
              title: "Reabilitação Urbana",
              description: "Renovação e modernização de edifícios mantendo a identidade e o encanto arquitetónico de Faro.",
              tag: "RENOVAÇÃO",
              href: "/contacto"
            },
            {
              title: "Aquisição de Terrenos",
              description: "Prospeção, estudo de viabilidade e avaliação rigorosa de terrenos com elevado potencial no Algarve.",
              tag: "TERRENOS",
              href: "/contacto"
            }
          ]}
        />
      </div>

      <div id="gallery-re" data-webild-section="GalleryGlyphRail" data-webild-section-id="GalleryGlyphRail-RE" data-section="gallery" data-scene>
        <GalleryGlyphRail
          number="03"
          title="Projetos & Renders"
          code="RE-03"
          items={[
            {
              title: "Empreendimento Residencial Faro",
              description: "Design moderno com acabamentos de excelência e integração paisagística.",
              tag: "Empreendimento",
              imageSrc: "https://view.k4ygroup.com/__l5e/assets-v1/6384e4c5-3c8c-4d73-8724-49d085a184c2/render-1.jpg",
              imageAlt: "Empreendimento imobiliário em Faro"
            },
            {
              title: "Arquitetura & Design de Render",
              description: "Modelação tridimensional detalhada para antecipação realista dos projetos.",
              tag: "3D Render",
              imageSrc: "https://view.k4ygroup.com/__l5e/assets-v1/90a843df-9c27-4882-bc68-0f5e1d854a57/render-3.jpg",
              imageAlt: "Render tridimensional de projeto"
            },
            {
              title: "Construção Steel Frame",
              description: "Soluções de engenharia com menor pegada ecológica e rapidez de execução.",
              tag: "Sustentabilidade",
              imageSrc: "https://img.b2bpic.net/free-photo/working-new-project-house_329181-9624.jpg",
              imageAlt: "Engenheiro a trabalhar em projeto imobiliário"
            }
          ]}
        />
      </div>

      <div id="contact-re" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-RE" data-section="contact">
        <ContactFormPhoto
          index="04"
          tag="Real Estate"
          title="Fale sobre o seu projeto imobiliário"
          topics={[
            "Investimento Imobiliário",
            "Casas & Steel Frame",
            "Desenvolvimento Imobiliário",
            "Avaliação de Terrenos"
          ]}
          buttonText="Enviar proposta"
          successText="Obrigado. Responderemos com a maior brevidade possível."
          imageSrc="https://view.k4ygroup.com/__l5e/assets-v1/90a843df-9c27-4882-bc68-0f5e1d854a57/render-3.jpg"
          imageAlt="Render projeto imobiliário Faro"
          labels={{
            firstName: "Nome *",
            lastName: "Apelido *",
            email: "Email *",
            company: "Empresa / Entidade",
            message: "Detalhes do projeto *",
            topic: "Interesse principal *"
          }}
          placeholders={{
            firstName: "O seu nome",
            lastName: "O seu apelido",
            company: "Empresa ou particular",
            message: "Descreva o seu projeto ou interesse imobiliário no Algarve..."
          }}
        />
      </div>
    </>
  );
}
