'use client'

import Image from 'next/image';
import styles from './order-item.module.scss';
import { useEffect } from 'react';
import { fetcher } from '@/helpers/fetcher';

export function OrderItem({ data }: any) {

  const date = new Date(data.created_at)
  const deliveryId = data.delivery.cdek_order_uuid
  useEffect(() => {
    fetcher(`${process.env.NEXT_PUBLIC_API_URL}v1/delivery/order-details/${deliveryId}`).then(res => console.log(res))
  }, [deliveryId])

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>
          <h4>Заказ от {date.toISOString().split('T')[0]}</h4>
          <span></span>
        </div>
        <h4 className={styles.price}>
          {data.total_price ? data.total_price : 'Цена по запросу'}
        </h4>
      </div>
      <div className={styles.content}>
        <div className={styles.body}>
          <div className={styles.status}>
            <span>Cтатус заказа: </span>
            <span>{data.status_label}</span>
          </div>
          <div className={styles.delivery}>
            <span>Дата доставки:</span>
            <span></span>
          </div>
        </div>

        <div className={styles.images}>
          {
            data.order_items.map((el: any) => <div className={styles.image} key={el.id}> <Image sizes='100% 100%' fill src={el.product.image.path} alt={''} /></div>)
          }
        </div>
      </div>
    </div>
  );
}
