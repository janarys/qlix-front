import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { ProductCard } from '@/components/product-card/product-card';
import { server_fetcher } from '@/helpers/server-fetcher';
import styles from './page.module.scss';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';

export default async function SellerPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const clearId = id.split('-')[id.split('-').length - 1];
  const data = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/${clearId}`,
  );
  const products = await server_fetcher(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/${clearId}/products`,
  );
  return (
    <Main>
      <Container>
        <Breadcrumbs />
        <div className={styles.avatarSection}>
          <img src={data.avatar || '/img/default-avatar.png'} alt="" />
        </div>
        <div className={styles.infoSection}>
          <div>
            <h1>{data.name}</h1>
            <p></p>
          </div>
          <div>
            <p></p>
            <p>{data.phone}</p>
          </div>
        </div>
        <div className={styles.products}>
          {products?.data &&
            products.data.map((product: any) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
        </div>
      </Container>
    </Main>
  );
}
