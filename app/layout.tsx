import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bella Vista Construções',
  description: 'Materiais elétricos, hidráulicos, pintura, ferramentas e itens para construção em Juazeiro/BA.',
}

export const viewport: Viewport = {
  themeColor: '#0b1e3f',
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
