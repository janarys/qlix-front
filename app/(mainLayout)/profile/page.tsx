'use client';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { Profile } from '@/components/profile/profile';
import { Container } from '@/components/v2/container/container';
import { Main } from '@/components/v2/main/main';
import { useAuthStore } from '@/store/useAuth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './page.module.scss';
import { useEffect, useRef, useState } from 'react';
export const fetchCache = 'force-no-store';
export default function ProfilePage() {
  const { push } = useRouter();
  const ref = useRef(null)
  const [isMounted, setMounted] = useState(false)
  const { logOut, profileType, profile, isSignedIn, getUser } = useAuthStore()
  const isSeller = profileType === 'seller'
  const [logout, setLogout] = useState(false)

  console.log(profile)

  useEffect(() => {
    getUser()
  }, [])

  useEffect(() => {
    if (ref.current) {
      setMounted(true)
    }


  }, [ref])




  if (!logout && isMounted && !isSignedIn) {
    push('/login')
  }



  const exit = () => {
    logOut()
    setLogout(true)
    push('/');
  };

  return (
    <Main>
      <Container>
        <Breadcrumbs />
        <div ref={ref} className={styles.container}>
          <aside className={styles.aside}>
            <img
              className={styles.avatar}
              src="/img/default-avatar.png"
              alt="avatar"
            />
            <div>
              <p>Статус: </p>

              <Link
                className={styles.beSeller}
                href={
                  isSeller
                    ? '/seller-profile'
                    : 'https://wa.me/+77051443862?text=Здравствуйте, я хотел бы стать продавцом на маркеплейсе qlixmed.kz'
                }
                target="_blank"
              >
                {isSeller ? 'Кабинет продавца' : 'Стать продавцом'}
              </Link>
            </div>
            <div>
              <p>Аккаунт</p>
              <Link href="/profile">Личные данные</Link>
            </div>
            <div className={styles.column}>
              <p>Заказы</p>
              {!isSeller && <Link href="/cart">Моя корзина</Link>}
              <Link href={isSeller ? "/seller-profile/orders" : "/orders"}>Мои заказы</Link>
            </div>
            <div>
              <button onClick={exit} className={styles.exit}>
                Выйти из аккаунта
              </button>
            </div>
          </aside>
          {profile && <Profile data={profile} />}
        </div>
      </Container>
    </Main>
  );
}
