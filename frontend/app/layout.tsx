import { Geist, Geist_Mono } from 'next/font/google';

import { THEME_SCRIPT } from '@/lib/theme';

import type { Metadata, Viewport } from 'next';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Vocarow',
  description: 'Build your own vocabulary books and study them with flashcards.',
  appleWebApp: {
    capable: true,
    title: 'Vocarow',
  },
};

// Shrink the page with the on-screen keyboard, so that dialogs can scroll to their last field
export const viewport: Viewport = {
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script adds the theme class before hydration, so the class differs from the server
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* TODO: consider bg color */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-400 dark:bg-background`}
      >
        {children}
      </body>
    </html>
  );
}
