import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { Pagination } from '@/components/pagination/pagination';
import { ProductCard } from '@/components/product-card/product-card';
import { Section } from '@/components/section/section';
import { server_fetcher } from '@/helpers/server-fetcher';
import { IMeta, IProduct } from '@/types';
import styles from './popular.module.scss';
import { Suspense } from 'react';
import { Container } from '@/components/v2/container/container';
import { Main } from '@/components/v2/main/main';

export const dynamic = 'force-dynamic'

export default async function PopularPage({ params: { page } }: any) {
  const { data, meta }: { data: IProduct[], meta: IMeta } = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/product/popular?page${page}&perPage=20`,
  );

  return (
    <Main>
      <Container>
        <Breadcrumbs popular={{ title: 'Популярные', slug: '/popular' }} />
        <Section title="Популярные" h1>
          <div className={styles.root}>
            {data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Section>
        <Suspense fallback="...">
          {
            meta.total && <Pagination slug='/popular' currentPage={page} pageCount={Math.ceil(meta.total / 20)} />
          }
        </Suspense>
      </Container>
    </Main>
  );
}
