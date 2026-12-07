import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import '@/styles/globals.css';
import { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://blog.yuvaraj.dev'),
  title: {
    default: 'yuvaraj.dev blog',
    template: '%s | yuvaraj.dev',
  },
  description: 'Practical write-ups on Node.js, React, databases and the cloud, by Yuvaraj V.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    siteName: 'yuvaraj.dev',
    title: 'yuvaraj.dev blog: Engineering notes, kept simple.',
    description: 'Practical write-ups on Node.js, React, databases and the cloud, by Yuvaraj V.',
    url: 'https://blog.yuvaraj.dev/',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAF7',
}

interface Props {
  children: React.ReactNode
}

export default function RootLayout({
  children,
}: Props) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
      {process.env.GOOGLE_ANALYTICS_ID ? <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID}></GoogleAnalytics> : null}
    </html>
  )
}
