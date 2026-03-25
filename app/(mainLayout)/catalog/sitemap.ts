import { BASE_URL } from '@/helpers/constants';
import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic'

async function getAllCategories() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/category/tree`);
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getAllCategories();
  const sub = data.filter((el: any) => el.sub_categories.length);
  const subsub = sub.filter((el: any) =>
    el.sub_categories.filter((item: any) => item.sub_categories.length),
  );
  return [
    ...data.map((category: any) => ({
      url: `${BASE_URL}/catalog/${category.slug}`,
      lastModified: new Date(),
      priority: 0.8,
    })),
    ...sub
      .map((category: any) =>
        category.sub_categories?.map((el: any) => {
          if (el.slug) {
            return {
              url: `${BASE_URL}/catalog/${category.slug}/${el.slug}`,
              lastModified: new Date(),
              priority: 0.8,
            };
          }
        }),
      )
      .flat(),
    ...subsub
      .map((category: any) =>
        category.sub_categories
          ?.map((el: any) => {
            if (el.slug) {
              return el.sub_categories?.map((item: any) => {
                if (item.slug) {
                  return {
                    url: `${BASE_URL}/catalog/${category.slug}/${el.slug}/${item.slug}`,
                    lastModified: new Date(),
                    priority: 0.8,
                  };
                }
              });
            }
          })
          .flat(),
      )
      .flat(),
  ];
}
