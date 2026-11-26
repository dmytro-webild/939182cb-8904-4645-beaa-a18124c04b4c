import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import AboutStatementBoxes from "@/components/sections/about/AboutStatementBoxes";
import ServicesPixelBoxes from "@/components/sections/features/ServicesPixelBoxes";
import TrustMediaPixelSection from "@/components/sections/trust/TrustMediaPixelSection";
import FloatingTrustBar from "@/components/sections/trust/FloatingTrustBar";
import GalleryGlyphRail from "@/components/sections/gallery/GalleryGlyphRail";
import PricingPixelPlans from "@/components/sections/pricing/PricingPixelPlans";
import TestimonialPixelCarousel from "@/components/sections/testimonial/TestimonialPixelCarousel";
import CertificationsPixelStrip from "@/components/sections/partners/CertificationsPixelStrip";
import FaqPixelToggleRows from "@/components/sections/faq/FaqPixelToggleRows";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";
import GlyphFieldStage from "@/components/kit/GlyphFieldStage";
import LoaderGlyphColumns from "@/components/loaders/LoaderGlyphColumns";

export default function HomePage() {
  return (
    <>
      <GlyphFieldStage
        introDelay={1.4}
        variant="architecture"
      />

      <LoaderGlyphColumns
        brand="K4Y Group"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-1" data-section="hero">
        <HeroGlyphField
          title="Criamos Valor No Algarve"
          description="Desenvolvemos projetos imobiliários e soluções de armazenamento seguro em Faro e no Algarve."
          primaryButton={{
            text: "Falar no WhatsApp",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Saber mais",
            href: "#about"
          }}
          introDelay={1.4}
        />
      </div>

      <FloatingTrustBar />

      <div id="about" data-webild-section="AboutStatementBoxes" data-webild-section-id="AboutStatementBoxes-1" data-section="about">
        <AboutStatementBoxes
          number="01"
          label="K4Y-01"
          title="K4Y Group Faro"
          tag="Atuação"
          description="Identificamos oportunidades, desenvolvemos projetos e gerimos ativos através das nossas duas áreas estratégicas no Algarve."
          body="Concentramos a nossa atividade no Distrito de Faro, combinando conhecimento profundo do mercado imobiliário local com instalações modernas de armazenamento seguro e acessível."
          items={[
            {
              title: "Foco Regional",
              value: "100%",
              description: "Atuação concentrada no Distrito de Faro e Algarve."
            },
            {
              title: "Áreas Negócio",
              value: "2",
              description: "Desenvolvimento imobiliário e soluções de armazenamento."
            },
            {
              title: "Sede",
              value: "Faro",
              description: "Presença local e conhecimento profundo do mercado."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesPixelBoxes" data-webild-section-id="ServicesPixelBoxes-1" data-section="services" data-scene>
        <ServicesPixelBoxes
          number="02"
          label="SERVIÇOS"
          title="Serviços Real Estate"
          imageSrc="https://img.b2bpic.net/free-photo/working-new-project-house_329181-9624.jpg"
          imageAlt="Working on new project of house"
          items={[
            {
              title: "Desenvolvimento Imobiliário",
              description: "Gestão completa e acompanhamento integral de projetos residenciais e comerciais no Algarve.",
              tag: "PROJETOS",
              href: "#contact"
            },
            {
              title: "Casas & Steel Frame",
              description: "Construção sustentável com tecnologia de estrutura de aço leve e alta eficiência.",
              tag: "CONSTRUÇÃO",
              href: "#contact"
            },
            {
              title: "Gestão Patrimonial",
              description: "Maximização e valorização de ativos imobiliários estratégicos no Distrito de Faro.",
              tag: "GESTÃO",
              href: "#contact"
            },
            {
              title: "Investimento Imobiliário",
              description: "Identificação e análise de oportunidades de elevado rendimento no mercado algarvio.",
              tag: "INVESTIMENTO",
              href: "#contact"
            },
            {
              title: "Reabilitação Urbana",
              description: "Renovação e modernização de edifícios respeitando a arquitetura e identidade local.",
              tag: "RENOVAÇÃO",
              href: "#contact"
            },
            {
              title: "Aquisição de Terrenos",
              description: "Prospeção e avaliação rigorosa de parcelas e terrenos com elevado potencial em Faro.",
              tag: "TERRENOS",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="trust" data-webild-section="TrustMediaPixelSection" data-webild-section-id="TrustMediaPixelSection-1" data-section="trust">
        <TrustMediaPixelSection
          number="03"
          label="CREDIBILIDADE"
          title="Média & Clientes de Destaque"
          tag="FARO & ALGARVE"
          description="A credibilidade dos nossos serviços de Real Estate e Self Storage é comprovada pelas referências na comunicação social regional e pela confiança de clientes institucionais."
        />
      </div>

      <div id="gallery" data-webild-section="GalleryGlyphRail" data-webild-section-id="GalleryGlyphRail-1" data-section="gallery" data-scene>
        <GalleryGlyphRail
          number="04"
          title="Self Storage"
          code="SEC-04"
          items={[
            {
              title: "Acessibilidade 24/7",
              description: "Acesso total aos seus pertences a qualquer hora do dia ou da noite.",
              tag: "Conveniência",
              imageSrc: "https://img.b2bpic.net/free-photo/warehouse-interior-with-wooden-crate_23-2152001507.jpg",
              imageAlt: "Warehouse interior with wooden crate"
            },
            {
              title: "Segurança Máxima",
              description: "Vigilância CCTV contínua e sistemas de controlo de acessos modernos.",
              tag: "Proteção",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-abstract-background-extruding-blocks_1048-12789.jpg",
              imageAlt: "3D render of an abstract background of extruding blocks"
            },
            {
              title: "Vários Tamanhos",
              description: "Módulos flexíveis para responder a necessidades individuais ou empresariais.",
              tag: "Dimensão",
              imageSrc: "https://img.b2bpic.net/free-photo/monochrome-grey-towels-spa-shelf-grey-towels_169016-69598.jpg",
              imageAlt: "Monochrome grey towels on spa shelf grey towels"
            },
            {
              title: "Ambiente Controlado",
              description: "Espaços limpos e secos para manter os seus bens em perfeitas condições.",
              tag: "Qualidade",
              imageSrc: "https://img.b2bpic.net/free-photo/city-built-interior-reflection-sign_1127-2361.jpg",
              imageAlt: "city built interior reflection sign"
            },
            {
              title: "Contratos Flexíveis",
              description: "Períodos de aluguer ajustados à sua medida, sem fidelizações rígidas.",
              tag: "Flexibilidade",
              imageSrc: "https://img.b2bpic.net/free-photo/selective-focus-shelves-full-with-boxes-ready-delivery_482257-77623.jpg",
              imageAlt: "blurred person in storage facility"
            },
            {
              title: "Localização em Faro",
              description: "Instalações de fácil acesso rodoviário no coração do Algarve.",
              tag: "Algarve",
              imageSrc: "https://img.b2bpic.net/free-photo/subway-station_1112-1829.jpg",
              imageAlt: "Subway station"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingPixelPlans" data-webild-section-id="PricingPixelPlans-1" data-section="pricing">
        <PricingPixelPlans
          number="05"
          title="Self Storage"
          label="OPÇÕES"
          items={[
            {
              title: "Box Pequeno",
              price: "Consulta",
              period: "Por mês",
              description: "Solução compacta para guardar objetos pessoais e pequenos volumes em Faro.",
              features: [
                "Acesso seguro e vigiado",
                "Localização em Faro",
                "Contratos flexíveis"
              ],
              button: {
                text: "Contactar",
                href: "#contact"
              }
            },
            {
              title: "Box Médio",
              price: "Consulta",
              period: "Por mês",
              description: "Espaço intermédio para mobiliário, documentos ou stock de empresas.",
              features: [
                "Acesso seguro e vigiado",
                "Localização em Faro",
                "Contratos flexíveis"
              ],
              button: {
                text: "Contactar",
                href: "#contact"
              }
            },
            {
              title: "Box Grande",
              price: "Consulta",
              period: "Por mês",
              description: "Área ampla para grandes volumes e armazenamento empresarial seguro.",
              features: [
                "Acesso seguro e vigiado",
                "Localização em Faro",
                "Contratos flexíveis"
              ],
              button: {
                text: "Contactar",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPixelCarousel" data-webild-section-id="TestimonialPixelCarousel-1" data-section="testimonial">
        <TestimonialPixelCarousel
          number="06"
          title="Avaliações"
          label="CLIENTES"
          items={[
            {
              quote: "Parceria de total confiança e rigor na gestão imobiliária no Algarve.",
              name: "Carolina Souza",
              role: "Investidora",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-pretty-businesswoman-holding-coffee-cup_23-2148187126.jpg",
              imageAlt: "Portrait of pretty businesswoman holding coffee cup"
            },
            {
              quote: "Instalações muito seguras, limpas e com excelente acessibilidade em Faro.",
              name: "Pedro Rodrigues",
              role: "Cliente Self-Storage",
              imageSrc: "https://img.b2bpic.net/free-photo/short-break-cup-coffee_329181-19687.jpg",
              imageAlt: "Short break for a cup of coffee"
            },
            {
              quote: "Visão estratégica incrível no mercado regional e rigor na execução.",
              name: "Beatriz Costa",
              role: "Parceira Comercial",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-woman-work_23-2149622870.jpg",
              imageAlt: "Front view smiley woman at work"
            },
            {
              quote: "Soluções rápidas, transparentes e muito eficientes para as minhas necessidades.",
              name: "Felipe Pereira",
              role: "Cliente Self-Storage",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-happy-bearded-man-suit-laughing-smiling-standing-white-background_1258-155212.jpg",
              imageAlt: "Closeup of happy bearded man in suit laughing and smiling standing on white background"
            }
          ]}
        />
      </div>

      <div id="certifications" data-webild-section="CertificationsPixelStrip" data-webild-section-id="CertificationsPixelStrip-1" data-section="certifications">
        <CertificationsPixelStrip
          number="07"
          label="PARCEIROS"
          title="Certificações & Parceiros"
          tag="FARO & ALGARVE"
          description="Reforçamos a credibilidade profissional do K4Y Group através do rigoroso cumprimento de normas, licenças oficiais do setor e parcerias estratégicas no Distrito de Faro."
          items={[
            {
              title: "IMPIC",
              subtitle: "Licença AMI Mediação Imobiliária",
              badge: "LICENÇA AMI [CONFIRMAR]",
              description: "Regulação e supervisão oficial das atividades de mediação imobiliária e construção em Portugal.",
              location: "Portugal / Algarve",
              icon: "award"
            },
            {
              title: "APEMIP",
              subtitle: "Associação de Mediação Imobiliária",
              badge: "MEMBRO AUTORIZADO",
              description: "Associação dos Profissionais e Empresas de Mediação Imobiliária de Portugal, garantindo ética e transparência.",
              location: "Nacional & Regional",
              icon: "shield"
            },
            {
              title: "ACRAL Faro",
              subtitle: "Associação Empresarial do Algarve",
              badge: "PARCEIRO EMPRESARIAL",
              description: "Associação do Comércio e Serviços da Região do Algarve, promovendo o desenvolvimento económico em Faro.",
              location: "Faro, Algarve",
              icon: "building"
            },
            {
              title: "APSS Portugal",
              subtitle: "Associação Portuguesa de Self Storage",
              badge: "PADRÃO SEGURANÇA",
              description: "Normas de excelência, segurança de acessos 24/7 e gestão de instalações de armazenamento.",
              location: "Portugal",
              icon: "warehouse"
            },
            {
              title: "Município de Faro",
              subtitle: "Desenvolvimento Local & Urbano",
              badge: "AUTORIDADE LOCAL",
              description: "Parceria e investimento continuado na requalificação e infraestrutura do concelho de Faro.",
              location: "Faro, Portugal",
              icon: "mappin"
            },
            {
              title: "CCDR Algarve",
              subtitle: "Desenvolvimento Regional",
              badge: "CONFORMIDADE REGIONAL",
              description: "Alinhamento com as diretrizes de desenvolvimento sustentável e ordenamento do território algarvio.",
              location: "Região do Algarve",
              icon: "check"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPixelToggleRows" data-webild-section-id="FaqPixelToggleRows-1" data-section="faq">
        <FaqPixelToggleRows
          index="08"
          tag="SEC-08"
          title="Perguntas Frequentes"
          items={[
            {
              title: "Onde estão sediados?",
              description: "Estamos sediados em Faro, com atuação focada em todo o Distrito e na região do Algarve."
            },
            {
              title: "Que serviços de Real Estate oferecem?",
              description: "Desenvolvimento imobiliário, investimento em ativos, gestão patrimonial e projetos em Steel Frame no Algarve."
            },
            {
              title: "Como funciona o Self Storage?",
              description: "Oferecemos unidades de arrumação seguras e flexíveis com acesso 24/7 em Faro para particulares e empresas."
            },
            {
              title: "Qual é o horário de atendimento?",
              description: "A nossa equipa de apoio está disponível de segunda a sexta-feira, das 09h00 às 18h00."
            },
            {
              title: "Como posso entrar em contacto?",
              description: "Pode contactar-nos através do e-mail geral@k4ygroup.pt ou pelo telefone 73-8724-49 para esclarecer qualquer questão."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-1" data-section="contact">
        <ContactFormPhoto
          index="05"
          tag="Contacto"
          title="Fale connosco"
          topics={[
            "Real Estate",
            "Self Storage",
            "Parcerias",
            "Geral"
          ]}
          buttonText="Enviar mensagem"
          successText="Obrigado. A nossa equipa responderá em breve."
          imageSrc="https://img.b2bpic.net/free-photo/hands-engineer-working-blueprint-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-697.jpg"
          imageAlt="Hands of Engineer working on blueprint,Construction concept. Engineering tools.Vintage tone retro filter effect,soft focus(selective focus)"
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
            company: "Nome da sua empresa",
            message: "Como podemos ajudar no seu projeto ou espaço?"
          }}
        />
      </div>
    </>
  );
}
