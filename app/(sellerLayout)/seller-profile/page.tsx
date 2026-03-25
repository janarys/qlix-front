'use client';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { Profile } from '@/components/profile/profile';
import { fetcher } from '@/helpers/fetcher';
import { useAuthStore } from '@/store/useAuth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import styles from './page.module.scss';

import { getCookie } from 'cookies-next';
import { useEffect } from 'react';
import { Container } from '@/components/v2/container/container';

export default function SellerPage() {
  const router = useRouter();
  const token = getCookie('token');

  const { push } = useRouter();
  const { logOut } = useAuthStore()
  const { isSignedIn } = useAuthStore()

  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/profile`,
    fetcher,
  );


  const isSeller =
    data && data.id
      ? Boolean(data.roles.find((user: any) => user.name === 'seller'))
      : false;

  useEffect(() => {
    if (!token) {
      router.push('/login');
    }
  }, [token, router]);

  if (!data) {
    return null;
  }
  if (!isSignedIn) {
    push('/login')
  }

  const exit = () => {
    push('/');
    logOut()
  };

  if (!data) {
    return null;
  }

  return (
    <main className={`section ${styles.container}`}>
      <div className={styles.wrapper}>
        <aside className={styles.aside}>
          <img
            className={styles.avatar}
            src="/img/default-avatar.png"
            alt="avatar"
          />
        </aside>
        <Profile data={data} />
      </div>
    </main>
  );
}
