import './globals.css';
import SwRegister from '../components/SwRegister';

export const metadata = {
  title: 'Paynix',
  description: 'Paynix - cashback partner portal',
  manifest: '/manifest.json',
  themeColor: '#17181a',
  robots: { index: false, follow: false },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>
        {children}
        <SwRegister />
      </body>
    </html>
  );
}
