import '@/app/ui/global.css';
import { goldman } from './ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${goldman.className} antialiased`}>{children}</body>
    </html>
  );
}
