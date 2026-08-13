import type { Metadata } from 'next';
import { Roboto, Rubik, Shadows_Into_Light } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--ff-roboto'
});

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--ff-rubik'
});

const shadows = Shadows_Into_Light({
  subsets: ['latin'],
  weight: '400',
  variable: '--ff-shadows-into-light'
});

export const metadata: Metadata = {
  title: 'Foodie - Supper delicious Burger in town!',
  description: 'Foodie restaurant landing page recreated in Next.js.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top" className={`${roboto.variable} ${rubik.variable} ${shadows.variable}`}>
        {children}
        <Script src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js" type="module" strategy="afterInteractive" />
        <Script src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js" noModule strategy="afterInteractive" />
      </body>
    </html>
  );
}