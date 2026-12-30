import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import WhatsAppButton from '@/components/WhatsAppButton';
export const metadata: Metadata = {
  title: 'Tagoum Aviation | Aircraft Sales, Acquisition & Brokerage',
  description: 'Tagoum Aviation connects aircraft buyers and sellers across South Africa through aircraft sales, acquisition, brokerage and management services.',
  openGraph: { title: 'Tagoum Aviation', description: 'Aircraft sales, acquisition, brokerage and management in South Africa.', type: 'website' }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en-ZA"><body><Header/>{children}<WhatsAppButton/><footer className="footer"><div className="footer-brand">TAGOUM<span className="gold"> AVIATION</span><small>SOUTH AFRICA · AIRCRAFT PARTNERS</small></div><p>Aircraft sales · Acquisition · Brokerage · Management</p><span>© {new Date().getFullYear()} Tagoum Aviation. All rights reserved.</span></footer></body></html>; }
