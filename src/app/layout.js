import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata = {
  title: 'Shorteen — The Cinematic Link Studio',
  description: 'A premium, high-performance URL shortener. Create short, powerful, and trackable links in seconds with advanced analytics.',
  openGraph: {
    title: 'Shorteen — The Cinematic Link Studio',
    description: 'A premium, high-performance URL shortener with real-time analytics.',
    url: 'https://shorteen.link', // Replace with final deployed URL
    siteName: 'Shorteen',
    images: [
      {
        url: '/og-image.png', // We can add an OG image later
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* DNS Prefetch for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning={process.env.NODE_ENV === 'development'}>
        <AuthProvider>
          {children}
          <Analytics />
          <SpeedInsights />
        </AuthProvider>
      </body>
    </html>
  );
}
