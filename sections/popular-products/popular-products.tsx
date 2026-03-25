import { ProductCard } from '@/components/product-card/product-card';
import { Section } from '@/components/section/section';
import { Slider } from '@/components/slider/slider';
import { IProduct } from '@/types';
import './popular-products.scss';
import { SliderProducts } from '@/components/slider-products/slider-products';
import { ShowMoreButton } from '@/components/show-more-button/show-more-button';

async function getPopularProducts(): Promise<{ data: IProduct[] }> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/popular?perPage=30&page=1`,
  );
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export async function PopularProductsSection() {

  const { data } = await getPopularProducts()

  return (
    <Section title="Популярные товары" headerContent={
      <ShowMoreButton href={'/popular'} label={'Смотреть больше'} />
    }>
      <SliderProducts data={data} />
    </Section >
    //   showMore={'/popular'}
  );
}
