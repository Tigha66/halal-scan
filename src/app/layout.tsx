import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HalalScan - Check if Food is Halal',
  description: 'Scan and check if food products are Halal for Muslims',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="text-white">{children}</body>
    </html>
  )
}
