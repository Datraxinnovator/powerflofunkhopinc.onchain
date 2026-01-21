import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Web3Provider } from '@/components/wallet/Web3Provider';
import '@/styles/globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'PowerFloFunkHopInc.OnChain - The Ultimate Platform for Music Professionals',
  description: 'Empowering the next generation of creators through decentralized systems. Transparent, secure, and built for the community. Join over 10,000 active artists and 1 million monthly visitors.',
  keywords: 'Web3, music platform, blockchain, NFT, creators, artists, decentralized, cryptocurrency, DeFi',
  authors: [{ name: 'PowerFloFunkHopInc.OnChain' }],
  creator: 'PowerFloFunkHopInc.OnChain',
  publisher: 'PowerFloFunkHopInc.OnChain',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://powerflofunkhopinc.onchain'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PowerFloFunkHopInc.OnChain - The Ultimate Platform for Music Professionals',
    description: 'Empowering the next generation of creators through decentralized systems. Join over 10,000 active artists and 1 million monthly visitors.',
    url: 'https://powerflofunkhopinc.onchain',
    siteName: 'PowerFloFunkHopInc.OnChain',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PowerFloFunkHopInc.OnChain - Web3 Music Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PowerFloFunkHopInc.OnChain - The Ultimate Platform for Music Professionals',
    description: 'Empowering the next generation of creators through decentralized systems.',
    images: ['/og-image.jpg'],
    creator: '@powerflofunkhop',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}
