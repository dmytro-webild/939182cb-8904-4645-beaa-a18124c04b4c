import { Outlet } from "react-router-dom";
import NavbarPixelBar from "@/components/navbars/NavbarPixelBar";
import FooterIndexColumns from "@/components/sections/footer/FooterIndexColumns";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPixelBar
          brand="K4Y Group"
          navItems={[
            {
              name: "Início",
              href: "#hero"
            },
            {
              name: "Sobre Nós",
              href: "#about"
            },
            {
              name: "Real Estate",
              href: "#services"
            },
            {
              name: "Média & Clientes",
              href: "#trust"
            },
            {
              name: "Self Storage",
              href: "#gallery"
            },
            {
              name: "Parceiros",
              href: "#certifications"
            },
            {
              name: "Contacto",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterIndexColumns
          brand="K4Y Group"
          columns={[
            {
              title: "Navegação",
              links: [
                {
                  text: "Início",
                  href: "#hero"
                },
                {
                  text: "Real Estate",
                  href: "#services"
                },
                {
                  text: "Média & Clientes",
                  href: "#trust"
                },
                {
                  text: "Self Storage",
                  href: "#gallery"
                },
                {
                  text: "Parceiros & Certificações",
                  href: "#certifications"
                },
                {
                  text: "Sobre Nós",
                  href: "#about"
                },
                {
                  text: "Contacto",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contacto",
              links: [
                {
                  text: "geral@k4ygroup.pt",
                  href: "mailto:geral@k4ygroup.pt"
                },
                {
                  text: "73-8724-49",
                  href: "tel:73-8724-49"
                },
                {
                  text: "Faro, Portugal",
                  href: "#contact"
                },
                {
                  text: "Instagram @k4ygroup.pt",
                  href: "#"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Política de Privacidade",
                  href: "/politica-de-privacidade"
                },
                {
                  text: "Livro de Reclamações",
                  href: "https://www.livroreclamacoes.pt/inicio"
                }
              ]
            }
          ]}
          infoLabel="Sobre o Grupo"
          statement="Especialistas em desenvolvimento imobiliário e soluções de armazenamento seguro em Faro e no Algarve, promovendo valor e visão de longo prazo."
          copyright="© 2026 K4Y Group. Todos os direitos reservados."
        />
      </footer>
    </div>
  );
}
