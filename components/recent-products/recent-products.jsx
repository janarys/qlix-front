import { SliderProducts } from '../slider-products/slider-products';
import './recent-products.scss';

async function getRecentProducts() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/recentlyViewed`,
  );
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function RecentProductsSection() {
  const recentProducts = await getRecentProducts();

  if (!recentProducts.data.length) {
    return null;
  }

  return (
    <SliderProducts
      data={recentProducts.data}
    />
  );
}
