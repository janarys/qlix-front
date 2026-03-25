'use client';
import { Title } from '@/components/title/title';
import { fetcher } from '@/helpers/fetcher';
import Link from 'next/link';
import useSWR from 'swr';
import styles from './page.module.scss';
export default function OrdersPage() {
  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/order/sold`,
    fetcher,
  );

  if (!data || !data.length) {
    <div className={styles.noData}>
      <div className={styles.text}>
        <h2>Заказов пока нет</h2>
        <p>Нажмите на кнопку ниже чтобы добавить свои товары</p>
      </div>
      <Link href="/seller-profile/products/add" className={styles.button}>
        Добавить товар
      </Link>
      <Link href="/seller-profile/products/upload" className={styles.upload}>
        Загрузить товары
      </Link>
    </div>;
  }

  return (
    <main className={`section ${styles.main_container}`}>
      <Title>Мои заказы</Title>
      <div className={styles.container}>
        {data &&
          data.map((el: any) => (
            <div key={el.id} className={styles.item}>
              <div className={styles.header}>
                <div>
                  <h3>Заказ от {el.created_at}</h3>
                </div>
                <div>
                  <h3>{el.total_price}KZT</h3>
                </div>
              </div>
              <div className={styles.main}>
                <div>
                  <div>
                    <span style={{ marginRight: '12px' }}>Cтатус заказа:</span>
                    <span>{el.status_label}</span>
                  </div>
                </div>
                <div className={styles.image}>
                  {el.order_items.map((item: any, index: number) => (
                    <img
                      key={index}
                      src={item.product.image?.path}
                      alt="image"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}
