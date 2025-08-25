import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VoyAI',
  description: 'Personalized AI Travel Agent',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}