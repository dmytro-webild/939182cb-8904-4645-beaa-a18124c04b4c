import { Outlet } from "react-router-dom";
import NavbarPixelBar from "@/components/navbars/NavbarPixelBar";
import FooterIndexColumns from "@/components/sections/footer/FooterIndexColumns";
import { MessageSquare } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPixelBar
          brand="K4Y Group"
          navItems={[
            {
              name: "Início",
              href: "/"
            },
            {
              name: "Real Estate",
              href: "/real-estate"
            },
            {
              name: "Self Storage",
              href: "/self-storage"
            },
            {
              name: "Contacto",
              href: "/contacto"
            },
            {
              name: "Política de Privacidade",
              href: "/politica-de-privacidade"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/351910000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[var(--primary-cta,#14b8a6)] text-black font-semibold px-4 py-3 shadow-lg transition-transform hover:scale-105 uppercase tracking-wide text-xs"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">Falar no WhatsApp</span>
      </a>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterIndexColumns
          brand="K4Y Group"
          columns={[
            {
              title: "Navegação",
              links: [
                {
                  text: "Início",
                  href: "/"
                },
                {
                  text: "Real Estate",
                  href: "/real-estate"
                },
                {
                  text: "Self Storage",
                  href: "/self-storage"
                },
                {
                  text: "Contacto",
                  href: "/contacto"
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
                  href: "/contacto"
                },
                {
                  text: "Instagram @k4ygroup.pt",
                  href: "https://instagram.com/k4ygroup.pt"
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
