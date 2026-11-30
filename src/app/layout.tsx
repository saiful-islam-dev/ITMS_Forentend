import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '../store/StoreProvider';
import { AppProvider } from '../context/AppContext';
import { AppShell } from '../components/shell/AppShell';

export const metadata: Metadata = {
  title: 'Apex Garments ITMS Enterprise | Location & Facility Management',
  description: 'Mission-critical IT Operations & Facility Management System for Apex Garments Ltd.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#faf8ff] text-[#131b2e] antialiased selection:bg-indigo-500 selection:text-white">
        <StoreProvider>
          <AppProvider>
            <AppShell>{children}</AppShell>
          </AppProvider>
        </StoreProvider>
      </body>
    </html>
  );
}

