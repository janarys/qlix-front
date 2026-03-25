'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Logo } from '../ui/logo/logo';
import styles from './page.module.scss';
import { getCookie, setCookie } from 'cookies-next';
import useSWR from 'swr';
import { fetcher } from '@/helpers/fetcher';
import { useEffect, useState } from 'react';

export function SellerHeader() {
  const router = useRouter();
  const token = getCookie('token');
  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/profile`,
    fetcher,
  );
  const [isOpen, setOpen] = useState(false);

  const pathname = usePathname();

  const exit = () => {
    router.push('/');
    setCookie('token', '');
  };

  useEffect(() => {
    if (!token) {
      router.push('/signin');
    }
  }, [token, router]);

  return (
    <header className={`${styles.container}`}>
      <div className={styles.top}>
        <Logo classNames={styles.img} isSeller />
        <div className={styles.right}>
          <div>
            <span className={styles.title}>{data?.company_name}</span>
          </div>
          <div>
            <div className={styles.avatar} onClick={() => setOpen(old => !old)}>
              {isOpen && (
                <div className={styles.menu}>
                  <div className={styles.first}>
                    <h4>{data?.company_name}</h4>
                    <p>{data?.phone}</p>
                  </div>
                  <div onClick={exit}>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9"
                        stroke="#5F5F5F"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 17L21 12L16 7"
                        stroke="#5F5F5F"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M21 12H9"
                        stroke="#5F5F5F"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <p>Выйти</p>
                  </div>
                </div>
              )}
              <svg
                className="ico-24 stroke"
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
              >
                <path
                  d="M21.6663 22.75V20.5833C21.6663 19.4341 21.2098 18.3319 20.3971 17.5192C19.5845 16.7065 18.4823 16.25 17.333 16.25H8.66634C7.51707 16.25 6.41487 16.7065 5.60221 17.5192C4.78955 18.3319 4.33301 19.4341 4.33301 20.5833V22.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.0003 11.9167C15.3936 11.9167 17.3337 9.97657 17.3337 7.58333C17.3337 5.1901 15.3936 3.25 13.0003 3.25C10.6071 3.25 8.66699 5.1901 8.66699 7.58333C8.66699 9.97657 10.6071 11.9167 13.0003 11.9167Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.bottom}`}>
        <ul>
          <li>
            <Link
              href="/seller-profile"
              className={pathname === '/seller-profile' ? styles.active : ''}
            >
              Главная
            </Link>
          </li>
          <li>
            <Link
              href="/seller-profile/products"
              className={pathname.includes('products') ? styles.active : ''}
            >
              Товары и цены
            </Link>
          </li>
          <li>
            <Link
              href="/seller-profile/orders"
              className={pathname.includes('orders') ? styles.active : ''}
            >
              Заказы
            </Link>
          </li>
          <li>
            <Link
              href="/seller-profile/feedbacks"
              className={pathname.includes('feedbacks') ? styles.active : ''}
            >
              Отзывы
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
