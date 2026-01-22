import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'FR Express | Mudanzas y Logística Premium Alicante',
  description: 'Servicio exclusivo de mudanzas y portes en Alicante. Disponibilidad 24h.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#FAFAFA] text-stone-600 antialiased selection:bg-stone-900 selection:text-white relative">
        <Script src="https://cdn.tailwindcss.com" strategy="afterInteractive" />
        <Script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  )
}
