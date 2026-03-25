import Link from 'next/link';
import styles from './burger-modal.module.scss';
import { usePathname } from 'next/navigation';
export function BurgerModal({
  isOpen,
  setOpen,
}: {
  isOpen: boolean;
  setOpen: (s: boolean) => void;
}) {
  const pathname = usePathname();
  const onItem = () => {
    setOpen(false);
  };
  return (
    <div
      className={styles.container}
      style={isOpen ? { display: 'flex' } : { display: 'none' }}
    >
      <ul className={styles.list} onClick={onItem}>
        <li className={styles.list_item}>
          <Link
            href={'/'}
            className={`${pathname === '/' ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>Главная</span>
            <svg
              className="ico-20 stroke"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.9375 4.625L11.5625 9.25L6.9375 13.875"
                stroke="currentColor"
                strokeWidth="1.54167"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            className={`${pathname.includes('products') ? `${styles.active}` : ''} ${styles.list_link}`}
            href={'/seller-profile/products'}
          >
            <span>Товары</span>
            <svg
              className="ico-20 stroke"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.9375 4.625L11.5625 9.25L6.9375 13.875"
                stroke="currentColor"
                strokeWidth="1.54167"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            href={'/seller-profile/orders'}
            className={`${pathname.includes('orders') ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>Заказы</span>
            <svg
              className="ico-20 stroke"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.9375 4.625L11.5625 9.25L6.9375 13.875"
                stroke="currentColor"
                strokeWidth="1.54167"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            href={'/seller-profile/feedbacks'}
            className={`${pathname.includes('feedbacks') ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>Отзывы</span>
            <svg
              className="ico-20 stroke"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.9375 4.625L11.5625 9.25L6.9375 13.875"
                stroke="currentColor"
                strokeWidth="1.54167"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </li>
      </ul>
    </div>
  );
}
