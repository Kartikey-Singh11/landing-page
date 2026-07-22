import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kartikey | Bridging AI, Strategy, and Resilience',
  description:
    'MBA Candidate at IIM Bodh Gaya | B.Tech CSE | Published Researcher | Former UPSC Aspirant. Tech-enabled leader bridging AI, strategy, and resilience.',
  keywords: [
    'Kartikey',
    'IIM Bodh Gaya',
    'MBA',
    'Image Forgery Detection',
    'UPSC',
    'IEEE',
    'Jaypee Institute of Information Technology',
  ],
  authors: [{ name: 'Kartikey' }],
  openGraph: {
    title: 'Kartikey | Bridging AI, Strategy, and Resilience',
    description:
      'MBA Candidate at IIM Bodh Gaya | B.Tech CSE | Published Researcher | Former UPSC Aspirant.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kartikey | Bridging AI, Strategy, and Resilience',
    description:
      'MBA Candidate at IIM Bodh Gaya | B.Tech CSE | Published Researcher | Former UPSC Aspirant.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
