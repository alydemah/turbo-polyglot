import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Turbo Polyglot - Next.js',
  description: 'Next.js app in Turbo Polyglot',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
