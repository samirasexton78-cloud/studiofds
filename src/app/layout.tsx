import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Timgad Travel | Smart HUD Destination Catalog',
  description: 'The world\'s first HUD-integrated destination catalog.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background-dark text-white selection:bg-primary/30 min-h-screen relative overflow-x-hidden">
        <div className="fixed inset-0 scanline z-50 opacity-30"></div>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
