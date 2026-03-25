import { ProductCategoriesSection } from '@/sections/product-categories/product-categories';
import { HeroSection } from '@/sections/hero/hero';
import { PopularProductsSection } from '@/sections/popular-products/popular-products';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Маркетплейс Qlixmed - продажа медицинских товаров и оборудования',
  description:
    'Маркетплейс по продаже товаров медицинского назначения. Широкий выбор медицинских инструментов, оборудования, инструментов и расходников. 🚑Маркетплейс медицинских товаров №1 в Казахстане. 📞Закажите товары для медиков по телефону 8 800 070 70 72. 📦Бесплатная доставка при заказе от 100,000 тенге!',
};

export default function Home() {
  return (
    <main className="section container">
      <HeroSection />
      <ProductCategoriesSection />
      <PopularProductsSection />
    </main>
  );
}
