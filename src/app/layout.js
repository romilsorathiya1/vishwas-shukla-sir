import './globals.css';

export const metadata = {
  title: 'Prof. Vishwas Shukla | Educator & Researcher',
  description: 'Portfolio of Prof. Vishwas Shukla – dedicated educator, researcher, and academic professional with expertise in higher education.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body>{children}</body>
    </html>
  );
}
