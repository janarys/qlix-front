import { CatalogCategories } from '@/components/catalog-categories/catalog-categories';
import { CatalogProducts } from '@/components/catalog-products/catalog-products';
import Crumbs, { ICrumbs } from '@/components/crumbs/crumbs';
import { Section } from '@/components/section/section';
import { server_fetcher } from '@/helpers/server-fetcher';
import { Metadata } from 'next';
import styles from './page.module.scss';

const getCategory = async (slug: string) => {
  const data = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/category/tree`,
  );


  const main_crumb = { label: 'Каталог', href: '/catalog' };
  let title;
  let crumbs: ICrumbs[] = [main_crumb];
  let categories = null;
  let id;
  let description;

  let seo = {
    title: title,
    keywords: '',
    description: '',
  };

  if (!data) {
    return null;
  }

  const nan = isNaN(Number(slug[slug.length - 1]));

  if (slug.length === (nan ? 1 : 2)) {
    data.map((category: any) => {
      if (category.slug === slug[0]) {
        title = category.category_name;
        id = category.id;
        crumbs = [
          main_crumb,
          { label: category.category_name, href: `/catalog/${category.slug}` },
        ];
        categories = category.sub_categories;
        description = category.description;
        seo = {
          title: category.seo_title,
          keywords: category.seo_keywords,
          description: category.seo_description,
        };
      }
    });
  }

  if (slug.length === (nan ? 2 : 3)) {
    data.map((category: any) => {
      category.sub_categories.map((el: any) => {
        if (el.slug === slug[1]) {
          title = el.category_name;
          id = el.id;
          crumbs = [
            main_crumb,
            {
              label: category.category_name,
              href: `/catalog/${category.slug}`,
            },
            {
              label: el.category_name,
              href: `/catalog/${category.slug}/${el.slug}`,
            },
          ];
          categories = el.sub_categories;
          description = el.description;
          seo = {
            title: el.seo_title,
            keywords: el.seo_keywords,
            description: el.seo_description,
          };
        }
      });
    });
  }

  if (slug.length === (nan ? 3 : 4)) {
    data.map((category: any) => {
      category.sub_categories.map((el: any) => {
        el.sub_categories.map((item: any) => {
          if (item.slug === slug[2]) {
            title = item.category_name;
            id = item.id;
            crumbs = [
              main_crumb,
              {
                label: category.category_name,
                href: `/catalog/${category.slug}`,
              },
              {
                label: el.category_name,
                href: `/catalog/${category.slug}/${el.slug}`,
              },
              {
                label: item.category_name,
                href: `/catalog/${category.slug}/${el.slug}/${item.slug}`,
              },
            ];
            categories = el;
            description = item.description;
            seo = {
              title: item.seo_title,
              keywords: item.seo_keywords,
              description: item.seo_description,
            };
          }
        });
      });
    });
  }

  return { title, crumbs, categories, id, seo, description };
};

export async function generateMetadata({
  params: { slug },
}: any): Promise<Metadata> {
  // read route params
  const data = await getCategory(slug);

  if (!data) {
    return {};
  }


  slug.pop()
  return {
    alternates: {
      canonical: `/catalog/${slug.join('/')}`,
    },
    ...data.seo,
  };
}

export default async function CategoriesPage({
  params: { slug },
  searchParams: { sortBy, perPage },
}: any) {
  const data = await getCategory(slug);



  const nan = isNaN(Number(slug[slug.length - 1]));

  if (!data) {
    return null;
  }

  const { title, categories, crumbs, id, seo, description } = data;
  const list = categories ? categories : [];


  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    url: `https://qlixmed.kz/product/${slug}`,
    name: seo.title,
    description: seo.description,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'KZT',
    },
  };


  return (
    <main className={`container section ${styles.root}`}>
      <Crumbs crumbs={crumbs} />
      <Section title={title as any} h1>
        <div className={styles.container}>
          <CatalogCategories
            data={list.length ? list : [data]}
            crumbs={crumbs[crumbs.length - 1].href}
          />
          <CatalogProducts
            perPage={perPage}
            page={nan ? '1' : slug[slug.length - 1]}
            sortBy={sortBy}
            description={description}
            id={id}
            slug={crumbs[crumbs.length - 1].href}
          />
        </div>
      </Section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
