import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import './globals.css';
import ToastContainer from '@/components/ui/Toast';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Nexus - Business Networking Reimagined',
  description: 'The next-generation business networking platform. Discover opportunities, build meaningful relationships, and create measurable value together.',
  keywords: ['Business Networking', 'Professional Connections', 'Business Opportunities', 'Israel Business Network', 'Entrepreneur Community'],
  authors: [{ name: 'Nexus Team' }],
  openGraph: {
    title: 'Nexus - Business Networking Reimagined',
    description: 'The next-generation business networking platform. Discover opportunities, build meaningful relationships, and create measurable value together.',
    type: 'website',
    locale: 'he_IL',
    alternateLocale: 'en_US',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <html lang="he" dir="rtl" className={`${inter.className} ${playfair.variable}`}>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <ToastContainer />
      </body>
    </html>
  );
}