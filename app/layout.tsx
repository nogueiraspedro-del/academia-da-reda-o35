import { Inter, Libre_Baskerville } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const serif = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata = {
  title: 'Academia da Redação',
  description: 'Evolua sua escrita para o ENEM e vestibulares.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans bg-[#F9FAFB] text-[#111827] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
