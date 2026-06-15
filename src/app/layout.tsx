import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Abril_Fatface } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'

// Fonte principal do corpo do texto — limpa e legível
const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

// Fonte display para o nome da marca — impactante e com personalidade
const abrilFatface = Abril_Fatface({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: "Ique's Burger",
  description: 'O melhor burger artesanal da região. Peça agora e retire na loja.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${abrilFatface.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
