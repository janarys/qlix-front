'use client'
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { OrderItem } from '@/components/order-item/order-item';
import { Container } from '@/components/v2/container/container';
import { Main } from '@/components/v2/main/main';
import { fetcher } from '@/helpers/fetcher';
import { useAuthStore } from '@/store/useAuth';
import { redirect, useRouter } from 'next/navigation';
import useSWR from 'swr';
import styles from './page.module.scss';
import { Spinner } from '@/components/spinner/spinner';
import { Section } from '@/components/section/section';
import { useEffect, useRef, useState } from 'react';

export default function OrdersPage() {
  const { isSignedIn } = useAuthStore()
  const ref = useRef(null)
  const [isMounted, setMounted] = useState(false)
  const { push } = useRouter()

  useEffect(() => {
    if (ref.current) {
      setMounted(true)
    }


  }, [ref])



  if (isMounted && !isSignedIn) {
    push('/login')
  }

  const { data, isLoading } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/order/purchased`,
    fetcher,
  );


  if (isLoading) {
    return <Main>
      <Container>
        <Spinner />
      </Container>
    </Main>
  }

  if (!data) {
    return <Main>
      <Container>
        {null}
      </Container>
    </Main>;
  }


  return (
    <Main>
      <Container>
        <Breadcrumbs />
        {!data && (
          <>
            <h1>Заказов пока нет</h1>
            <p>После успешного оформления товара здесь появятся позиции</p>
          </>
        )}
        {data && (
          <div>
            <Section h1 title="Мои заказы">
              <div className={styles.list}>
                {data.map((el: any) => (
                  <OrderItem key={el.id} data={el} />
                ))}
              </div>
            </Section>
          </div>
        )}
      </Container>
    </Main>
  );
}
