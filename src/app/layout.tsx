import type { Metadata } from 'next';
import { Outfit, Fira_Code } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Autonomex — No-Code Algo Trading Platform',
  description:
    'SEBI-compliant AI-powered no-code algorithmic trading platform. Build, backtest, and deploy trading strategies with zero coding — all with built-in compliance and risk management.',
  keywords: 'algo trading, no-code, SEBI compliant, strategy builder, backtesting, NSE, BSE, India',
  authors: [{ name: 'Autonomex Team' }],
  openGraph: {
    title: 'Autonomex — No-Code Algo Trading Platform',
    description: 'Build and deploy SEBI-compliant algo trading strategies with zero coding.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} ${firaCode.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
