import './globals.css';
import { ReactNode } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap'
});

export const metadata = {
  title: 'Plus Logo',
  description: 'Creative logo design for the word Plus.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={plusJakarta.className}>{children}</body>
    </html>
  );
}
