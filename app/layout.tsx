import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VERDICT — Angara Creative Intelligence',
  description: 'Brutal, evidence-grounded Meta ad-creative analysis for Angara.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
