import { BASE_URL } from '@/helpers/constants';
import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic'

async function getAllProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/allProducts`);
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getAllProducts();
  return data.map((product: any) => ({
    url: `${BASE_URL}/product/${product.slug}-${product.id}`,
    lastModified: new Date(product.updated_at),
    priority: 0.6,
  }));
}
