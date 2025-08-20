import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cahit Oben — Resmi Web Sitesi',
  description: 'Cahit Oben’in müzik kayıtları, arşiv hikâyeleri ve resim çalışmaları. Remaster seçkiler, diskografi ve dijital platform bağlantıları.',
  keywords: ['Cahit Oben', 'Türk pop arşiv', 'Türk rock', '70ler müzik', 'remaster', 'diskografi', 'Türk pop şarkıları'],
  openGraph: {
    title: 'Cahit Oben — Resmi Web Sitesi',
    description: 'Müzik ve resim çalışmaları. Arşivden dijitale remaster kayıtlar.',
    url: 'https://cahitoben.com',
    siteName: 'Cahit Oben',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Cahit Oben' }],
    locale: 'tr_TR',
    type: 'website',
  },
  alternates: { canonical: 'https://cahitoben.com' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
