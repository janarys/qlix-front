import { Footer } from '@/components/footer/footer';
import { SellerHeader } from '@/components/seller-header/page';
import { Suspense } from 'react';
import '../globals.scss';
import { Metadata } from 'next';
import { SellerMobileHeader } from '@/components/seller-mobile-header/seller-mobile-header';

export const metadata: Metadata = {
  title: 'Qlixmed',
  description: 'Qlixmed',
  icons: {
    icon: [
      {
        url: '/img/favicon.svg',
        href: '/img/favicon.svg',
      },
    ],
  },
};

export default function SellerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SellerHeader />
        <SellerMobileHeader />
        <Suspense>{children}</Suspense>
        <Footer />
      </body>
    </html>
  );
}
