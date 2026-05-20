import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Astra - Next-gen SaaS Landing Page',
  description: 'Experience the future of SaaS with Astra. Join us today.',
  openGraph: {
    title: 'Astra - Next-gen SaaS Landing Page',
    description: 'Experience the future of SaaS with Astra. Join us today.',
    url: 'https://astra.example.com',
    site_name: 'Astra',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
