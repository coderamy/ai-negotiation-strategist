import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Negotiation Strategist',
  description: 'Master the Art of Strategic Influence',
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
