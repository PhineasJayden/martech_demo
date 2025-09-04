import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Martech_Demo',
  description: 'A small Demo for my Interview process at justWatch',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
