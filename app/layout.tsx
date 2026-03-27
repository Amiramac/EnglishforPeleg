import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ציור אנימה עם פלג 🎌',
  description: 'הדרכות ציור אנימה ומנגה לפלג',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-gray-50" style={{ fontFamily: 'Heebo, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
