import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Desarrollador Full Stack Senior - Únete a nuestro equipo',
  description: 'Oferta de empleo para Desarrollador Full Stack Senior en Madrid. Stack: React, Node.js, AWS. Salario: €45K-€65K.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}