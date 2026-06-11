import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AURA DiMob — Empreendimentos Imobiliários',
  description:
    'Empreendimentos residenciais e mistos em localizações estratégicas. Cadastre-se para receber informações exclusivas.',
  metadataBase: new URL('https://auradimob.com.br'),
  openGraph: {
    title: 'AURA DiMob — Empreendimentos Imobiliários',
    description:
      'Empreendimentos residenciais e mistos em localizações estratégicas. Cadastre-se para receber informações exclusivas.',
    images: ['/images/aura-hero-tower.png'],
    locale: 'pt_BR',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Raleway:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
