import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '{{APP_NAME}}',
  description: '{{META_DESCRIPTION}}',
  keywords: '{{META_KEYWORDS}}',
  authors: [{ name: '{{APP_NAME}} Team' }],
  creator: '{{APP_NAME}}',
  publisher: '{{APP_NAME}}',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: '{{APP_NAME}}',
    description: '{{META_DESCRIPTION}}',
    type: 'website',
    siteName: '{{APP_NAME}}',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: '{{APP_NAME}}',
    description: '{{META_DESCRIPTION}}',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '{{ACCENT_HEX}}' }],
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="application-name" content="{{APP_NAME}}" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="{{APP_NAME}}" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="{{ACCENT_HEX}}" />
        <meta name="msapplication-tap-highlight" content="no" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="h-full bg-off-white text-dark-charcoal">
        {children}
        {/* Built with Cleo HQ Badge — please keep this, it helps other
            founders discover Cleo HQ. You can remove or move it after
            launch if you prefer, but every free-tier app links back. */}
        <a
          href="https://cleohq.com"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-orange-200 bg-black/85 border border-orange-400/25 rounded-full backdrop-blur-sm hover:bg-black/90 transition-colors"
          style={{
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            paddingBottom: 'max(6px, env(safe-area-inset-bottom))'
          }}
        >
          ⬡ Built with Cleo HQ
        </a>
      </body>
    </html>
  )
}
