import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Franic Villa Properties | Find a Property That Moves You Forward',
  description:
    'Discover residential, commercial and investment property opportunities with Franic Villa Properties.',
  openGraph: {
    title: 'Franic Villa Properties',
    description: 'Thoughtful guidance for your next property decision.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
