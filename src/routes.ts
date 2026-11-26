export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Início', pageFile: 'HomePage' },
  { path: '/real-estate', label: 'Real Estate', pageFile: 'RealEstatePage' },
  { path: '/self-storage', label: 'Self Storage', pageFile: 'SelfStoragePage' },
  { path: '/contacto', label: 'Contacto', pageFile: 'ContactoPage' },
  { path: '/politica-de-privacidade', label: 'Política de Privacidade', pageFile: 'PoliticaPrivacidadePage' },
];
