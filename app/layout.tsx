import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Devansh Singh — Full Stack Developer Portfolio',
  description:
    'Full Stack Developer specializing in React, Next.js, Node.js, and cloud infrastructure. View my projects, skills, certifications, and coding profiles.',
  keywords: [
    'Devansh Singh',
    'Full Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'Portfolio',
    'India',
    'Software Engineer',
  ],
  authors: [{ name: 'Devansh Singh', url: 'https://github.com/Devansh1974' }],
  openGraph: {
    title: 'Devansh Singh — Full Stack Developer',
    description:
      'Cinematic 3D developer portfolio. Building scalable systems that perform at the edge.',
    url: 'https://devanshsingh.dev',
    siteName: 'Devansh Singh Portfolio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Devansh Singh — Full Stack Developer',
    description: 'Cinematic 3D portfolio — physics-driven, interactive, immersive.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Devansh Singh',
              jobTitle: 'Full Stack Developer',
              url: 'https://github.com/Devansh1974',
              sameAs: [
                'https://github.com/Devansh1974',
                'https://www.linkedin.com/in/devanshsingh2006/',
              ],
              email: 'devanshsingh1974@gmail.com',
              address: { '@type': 'PostalAddress', addressCountry: 'IN' },
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} antialiased bg-black`}>
        {children}
      </body>
    </html>
  );
}
