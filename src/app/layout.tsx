import type { Metadata } from 'next'
import { Barlow, Oswald } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import './site.css'

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['500', '600', '700'],
})

const barlow = Barlow({
  subsets: ['latin'],
  variable: '--font-barlow',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Courtiv — Court & Club Management Platform',
    template: '%s — Courtiv',
  },
  description:
    'Courtiv is the all-in-one platform that helps sports clubs manage court bookings, tournaments, memberships, CRM, and analytics from one place.',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body className={`${oswald.variable} ${barlow.variable}`}>
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
