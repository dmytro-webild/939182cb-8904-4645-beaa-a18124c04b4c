import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import GalleryGlyphRail from "@/components/sections/gallery/GalleryGlyphRail";
import PricingPixelPlans from "@/components/sections/pricing/PricingPixelPlans";
import FaqPixelToggleRows from "@/components/sections/faq/FaqPixelToggleRows";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";

export default function SelfStoragePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-SS" data-section="hero">
        <HeroGlyphField
          title="Self Storage Faro"
          description="Soluções de armazenamento seguro, flexível e acessível para particulares e empresas no Algarve."
          primaryButton={{
            text: "Reservar Box",
            href: "/contacto"
          }}
          secondaryButton={{
            text: "Ver Módulos",
            href: "#pricing"
          }}
          introDelay={0.2}
        />
      </div>

      <div id="features-ss" data-webild-section="GalleryGlyphRail" data-webild-section-id="GalleryGlyphRail-SS" data-section="gallery" data-scene>
        <GalleryGlyphRail
          number="01"
          title="Instalações & Serviços"
          code="STORAGE-01"
          items={[
            {
              title: "Acessibilidade 24/7",
              description: "Acesso total aos seus pertences a qualquer hora do dia ou da noite com toda a comodidade.",
              tag: "Conveniência",
              imageSrc: "https://img.b2bpic.net/free-photo/warehouse-interior-with-wooden-crate_23-2152001507.jpg",
              imageAlt: "Armazém seguro K4Y Group"
            },
            {
              title: "Segurança CCTV Contínua",
              description: "Vigilância de vídeo 24 horas e sistemas eletrónicos de controlo de acessos rigorosos.",
              tag: "Proteção",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-abstract-background-extruding-blocks_1048-12789.jpg",
              imageAlt: "Estruturas de segurança modernas"
            },
            {
              title: "Tamanhos Flexíveis",
              description: "Módulos de várias áreas para responder exatamente ao espaço que necessita.",
              tag: "Dimensão",
              imageSrc: "https://img.b2bpic.net/free-photo/monochrome-grey-towels-spa-shelf-grey-towels_169016-69598.jpg",
              imageAlt: "Prateleiras e módulos organizados"
            },
            {
              title: "Ambiente Limpo & Seco",
              description: "Espaços mantidos em condições ideais para preservar móveis, documentos e bens valiosos.",
              tag: "Preservação",
              imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-shelves-full-with-boxes-ready-delivery_482257-77623.jpg",
              imageAlt: "Instalação de armazenamento em Faro"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingPixelPlans" data-webild-section-id="PricingPixelPlans-SS" data-section="pricing">
        <PricingPixelPlans
          number="02"
          title="Opções de Armazenamento"
          label="MÓDULOS"
          items={[
            {
              title: "Box Pequeno",
              price: "Sob Consulta",
              period: "Por mês",
              description: "Ideal para caixas, documentos, malas e pequenos objetos pessoais.",
              features: [
                "Acesso 24 horas por dia",
                "Vigilância de vídeo CCTV",
                "Sem fidelização obrigatória",
                "Localização central em Faro"
              ],
              button: {
                text: "Pedir Orçamento",
                href: "/contacto"
              }
            },
            {
              title: "Box Médio",
              price: "Sob Consulta",
              period: "Por mês",
              description: "Espaço perfeito para mobiliário de um apartamento ou stock comercial de pequena empresa.",
              features: [
                "Acesso 24 horas por dia",
                "Vigilância de vídeo CCTV",
                "Sem fidelização obrigatória",
                "Carga e descarga facilitada"
              ],
              button: {
                text: "Pedir Orçamento",
                href: "/contacto"
              }
            },
            {
              title: "Box Grande",
              price: "Sob Consulta",
              period: "Por mês",
              description: "Área ampla para mudanças completas, equipamentos comerciais ou arquivo empresarial.",
              features: [
                "Acesso 24 horas por dia",
                "Vigilância de vídeo CCTV",
                "Acesso direto de viaturas",
                "Descontos para longa duração"
              ],
              button: {
                text: "Pedir Orçamento",
                href: "/contacto"
              }
            }
          ]}
        />
      </div>

      <div id="faq-ss" data-webild-section="FaqPixelToggleRows" data-webild-section-id="FaqPixelToggleRows-SS" data-section="faq">
        <FaqPixelToggleRows
          index="03"
          tag="FAQ STORAGE"
          title="Perguntas Frequentes - Self Storage"
          items={[
            {
              title: "Como posso aceder ao meu box?",
              description: "Os nossos clientes possuem acesso individualizado 24 horas por dia, 7 dias por semana, através do nosso sistema de controlo de acessos."
            },
            {
              title: "Qual é a duração mínima do contrato?",
              description: "Oferecemos contratos de arrendamento de espaço flexíveis, ajustados às suas necessidades temporárias ou de longo prazo."
            },
            {
              title: "O que posso guardar no meu box?",
              description: "Pode guardar mobiliário, eletrodomésticos, arquivos empresariais, equipamentos desportivos e stock comercial. É proibido guardar materiais inflamáveis ou perigosos."
            },
            {
              title: "Como é garantida a segurança?",
              description: "As instalações contam com vigilância por circuito fechado de televisão (CCTV) contínua, alarmes e acesso exclusivo por código/chave."
            }
          ]}
        />
      </div>

      <div id="contact-ss" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-SS" data-section="contact">
        <ContactFormPhoto
          index="04"
          tag="Self Storage"
          title="Reserve o seu espaço em Faro"
          topics={[
            "Box Pequeno",
            "Box Médio",
            "Box Grande",
            "Armazenamento Empresarial"
          ]}
          buttonText="Pedir disponibilidade"
          successText="Obrigado pelo seu contacto. Confirmaremos a disponibilidade do box em breve."
          imageSrc="https://img.b2bpic.net/free-photo/warehouse-interior-with-wooden-crate_23-2152001507.jpg"
          imageAlt="Self storage em Faro K4Y Group"
          labels={{
            firstName: "Nome *",
            lastName: "Apelido *",
            email: "Email *",
            company: "Empresa (opcional)",
            message: "Necessidades de espaço *",
            topic: "Módulo preferencial *"
          }}
          placeholders={{
            firstName: "O seu nome",
            lastName: "O seu apelido",
            company: "Empresa ou particular",
            message: "Indique a estimativa de volume ou data pretendida para entrada..."
          }}
        />
      </div>
    </>
  );
}
