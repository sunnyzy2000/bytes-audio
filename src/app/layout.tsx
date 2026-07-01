import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import { LocalAuthProvider } from '@/components/local-auth-provider';

export const metadata: Metadata = {
  title: 'Bytes Audio',
  description: 'Premium AI voice agent platform for businesses and companions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <LocalAuthProvider>
          {children}
        </LocalAuthProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
