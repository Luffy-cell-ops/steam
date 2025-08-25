import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Stream Hub',
  description: 'Legal streaming from public domain and Creative Commons sources'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}

