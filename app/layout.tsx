import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import '@fontsource-variable/montserrat';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solaris JD Guedala | Apartamentos ao lado da Estação São Paulo-Morumbi | Engelux',
  description: 'Apartamentos de 1 e 2 dormitórios com varanda no Caxingui, ao lado da Estação São Paulo-Morumbi da Linha 4-Amarela. Fale com um consultor ou agende uma visita.',
  openGraph: {
    title: 'Solaris JD Guedala | Engelux',
    description: 'Sua próxima fase começa ao lado do metrô. 1 e 2 dormitórios com varanda no Caxingui.',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: { index: false, follow: false }, // VALIDAR: liberar indexação quando a página for para o domínio final
};

export const viewport: Viewport = { themeColor: '#5B343B', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  return (
    <html lang="pt-BR">
      <head>
        {process.env.NODE_ENV === 'development' && (
          <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="afterInteractive" />
        )}
        {gtm && (
          <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>
        )}
      </head>
      <body id="topo">{children}</body>
    </html>
  );
}
