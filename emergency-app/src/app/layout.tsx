import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { EmergencyProvider } from '@/context/EmergencyContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '3MTT SOS Services',
  description: 'Fast, accessible medical emergency response web application.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '3MTT SOS Services',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ef4444' },
    { media: '(prefers-color-scheme: dark)', color: '#991b1b' },
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <EmergencyProvider>
          {children}
        </EmergencyProvider>
      </body>
    </html>
  );
}
