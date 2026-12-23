import './globals.css';

export const metadata = {
  title: 'AMORI Cake — Baked With Love | Mini Design System',
  description: 'Toko Kue Artisan & Mini Design System Berbasis BEM pada Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}

