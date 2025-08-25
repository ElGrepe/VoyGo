import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proyecto Reiniciado',
  description: 'Un proyecto reiniciado a su estado más básico.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
