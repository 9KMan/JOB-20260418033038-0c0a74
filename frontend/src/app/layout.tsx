import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Finjobsly - AI-Powered Fintech Job Platform',
  description: 'Find your dream fintech job with AI-powered job matching and career insights',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}