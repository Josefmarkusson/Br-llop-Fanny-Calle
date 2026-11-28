import './globals.css';

export const metadata = {
  title: 'Fanny & Calle — 29 maj 2027',
  description: 'Vi gifter oss den 29 maj 2027 i Skåne. Här hittar du program, plats och praktisk information.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
