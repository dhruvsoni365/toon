import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TOON Playground - Interactive Format Converter',
  description: 'Convert between JSON and TOON format with real-time token counting and comparison',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
