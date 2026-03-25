import { RecentProductsSection } from '@/components/recent-products/recent-products';
import { server_fetcher } from '@/helpers/server-fetcher';
import { CatalogCategoryFilter } from '../catalog-category-filter/catalog-category-filter';
import { Pagination } from '../pagination/pagination';
import { ProductCard } from '../product-card/product-card';
import styles from './catalog-products.module.scss';

export async function CatalogProducts({
  id,
  page,
  description,
  sortBy,
  perPage,
  slug,
}: {
  id: string | undefined;
  page: string;
  description?: string;
  sortBy: string;
  perPage: string;
  slug: string,
}) {
  if (!id) {
    return null;
  }
  const data: any = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/getByCategoryPaginated/${id}?page=${page}&perPage=${perPage ? perPage : '15'}&sortBy=${sortBy ? sortBy : 'popularity'}`,
  );
  const totalProducts = data.meta.total;

  if (!data.data) {
    return null;
  }

  return (
    <div className={styles.root}>
      <CatalogCategoryFilter />
      <div className={styles.container}>
        {data.data.map((product: any) => (
          <ProductCard
            product={product}
            key={product.id}
          />
        ))}
      </div>
      <Pagination
        pageCount={Math.ceil(totalProducts / (Number(perPage) || 15))}
        currentPage={page}
        slug={slug}
      />
      <RecentProductsSection />
      <p className={styles.description} dangerouslySetInnerHTML={{ __html: JSON.stringify(description) }} />
    </div>
  );
}
