import { BASE_URL } from '@/helpers/constants';
import { server_fetcher } from '@/helpers/server-fetcher';
import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/allSellers`,
  );
  return data.map((seller: any) => ({
    url: `${BASE_URL}/seller/${seller.id}`,
    lastModified: new Date(),
    priority: 0.6,
  }));
}
