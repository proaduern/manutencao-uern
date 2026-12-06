import type { Metadata } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Manutenção Predial — UERN | PROAD',
  description: 'Sistema Integrado de Gestão de Manutenção Predial da Universidade do Estado do Rio Grande do Norte (UERN)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={lato.variable}>
      <body className="min-h-screen bg-slate-50 text-slate-900" style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
