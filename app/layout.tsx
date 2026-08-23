import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Great_Vibes, Patrick_Hand, Poppins } from 'next/font/google'
import './globals.css'

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-vibes',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
})

const patrickHand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-patrick',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Para mi estrellita · francisssss & Karoll · 7 meses',
  description:
    'Una carta de amor digital para francisssss, de Karoll. Siete meses de nosotros, recuerdos, notitas y una carta final.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF7F8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${greatVibes.variable} ${poppins.variable} ${patrickHand.variable} bg-background`}
    >
      <body className="bg-background text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
