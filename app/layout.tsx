import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JF Material de Construção',
  description: 'Materiais para construir, reformar e transformar seu projeto.',
}

export const viewport: Viewport = {
  themeColor: '#c91f26',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body>{children}</body>
    </html>
  )
}
