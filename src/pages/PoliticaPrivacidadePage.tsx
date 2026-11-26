import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-Privacy" data-section="hero">
        <HeroGlyphField
          title="Política de Privacidade"
          description="Informação sobre o tratamento e proteção de dados pessoais no K4Y Group."
          primaryButton={{
            text: "Contactar Encarregado",
            href: "mailto:geral@k4ygroup.pt"
          }}
          secondaryButton={{
            text: "Voltar ao Início",
            href: "/"
          }}
          introDelay={0.2}
        />
      </div>

      <section className="py-[var(--section-space)]" data-section="privacy-content">
        <div className="mx-auto w-[var(--container)] max-w-4xl space-y-8 text-foreground">
          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              1. Enquadramento e Responsável pelo Tratamento
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              O K4Y Group, sediado em Faro, Algarve, Portugal, está empenhado em proteger a privacidade e os dados pessoais dos seus clientes, parceiros e utilizadores. Esta Política de Privacidade descreve como recolhemos, utilizamos, armazenamos e protegemos as suas informações pessoais, em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD) e a legislação aplicável em Portugal.
            </p>
          </div>

          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              2. Dados Pessoais Recolhidos
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Recolhemos apenas os dados necessários para prestação de serviços nas nossas áreas de Real Estate e Self Storage:
            </p>
            <ul className="list-disc list-inside text-[length:var(--text-body)] text-muted-foreground space-y-2">
              <li>Dados de contacto: nome, endereço de e-mail, número de telefone e morada.</li>
              <li>Informação de faturação e dados contratuais para prestação de serviços de Self Storage ou transações imobiliárias.</li>
              <li>Dados de navegação técnica e cookies essenciais para o funcionamento do website.</li>
            </ul>
          </div>

          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              3. Finalidades do Tratamento
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Os seus dados pessoais são utilizados estritamente para as seguintes finalidades:
            </p>
            <ul className="list-disc list-inside text-[length:var(--text-body)] text-muted-foreground space-y-2">
              <li>Gestão da relação contratual e prestação de serviços de apoio ao cliente.</li>
              <li>Comunicação referente a projetos imobiliários, consultas de viabilidade e gestão de reservas de Self Storage.</li>
              <li>Cumprimento de obrigações legais e fiscais aplicáveis em Portugal.</li>
            </ul>
          </div>

          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              4. Direitos dos Titulares dos Dados
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Nos termos da lei, é-lhe garantido o direito de acesso, retificação, eliminação, limitação do tratamento, portabilidade e oposição ao tratamento dos seus dados pessoais. Pode exercer qualquer um destes direitos enviando um e-mail para <a href="mailto:geral@k4ygroup.pt" className="text-accent underline">geral@k4ygroup.pt</a>.
            </p>
          </div>

          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              5. Segurança das Informações e Conservação
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Implementamos medidas de segurança técnicas e organizativas adequadas para proteger os seus dados contra perda, acesso não autorizado ou divulgação. Os dados serão conservados durante o período estritamente necessário à finalidade para a qual foram recolhidos ou enquanto vigorar a relação comercial.
            </p>
          </div>

          <div className="kit-card p-6 md:p-8 space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-semibold uppercase tracking-[var(--heading-tracking)] text-accent">
              6. Contactos e Livro de Reclamações
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Para qualquer dúvida relativa a esta política ou para exercer os seus direitos, entre em contacto connosco através do e-mail <a href="mailto:geral@k4ygroup.pt" className="text-accent underline">geral@k4ygroup.pt</a>. Recordamos também que dispomos do <a href="https://www.livroreclamacoes.pt/inicio" target="_blank" rel="noopener noreferrer" className="text-accent underline">Livro de Reclamações Eletrónico</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
