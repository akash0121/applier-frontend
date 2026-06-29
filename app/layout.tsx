import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from './auth-context';
import AuthGate from '@/components/AuthGate';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'applier — automated LinkedIn job search',
  description: 'Upload your resume once. Search LinkedIn jobs. Track every application.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-ink text-white antialiased">
        <AuthProvider>
          <Navbar />
          <main className="mx-auto min-h-[calc(100vh-57px)] max-w-6xl px-6 py-8">
            <AuthGate>{children}</AuthGate>
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
