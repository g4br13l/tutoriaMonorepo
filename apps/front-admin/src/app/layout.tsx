import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import { AppProviders } from '../shared/react/providers/appProviders'
import '@repo/ui/globals.css'



const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin', 'latin-ext'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'Tutoria',
  description: 'Aprenda com a prática',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${outfit.variable} antialiased`}
      >
        <AppProviders>
          {children}
        </AppProviders>

      </body>
    </html>
  )
}
