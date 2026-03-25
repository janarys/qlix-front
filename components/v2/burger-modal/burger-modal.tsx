// TODO rebuild component
import { Icon } from '@/components/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './burger-modal.module.scss';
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
            href={'/about'}
            className={`${pathname === '/about' ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>О компании</span>
            <Icon name="Arrow" />
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            className={`${pathname === '/partners' ? `${styles.active}` : ''} ${styles.list_link}`}
            href={'/partners'}
          >
            <span>Партнерам</span>
            <Icon name="Arrow" />
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            href={'/faq'}
            className={`${pathname === '/faq' ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>Вопросы и ответы</span>
            <Icon name="Arrow" />
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link
            href={'/delivery'}
            className={`${pathname === '/delivery' ? `${styles.active}` : ''} ${styles.list_link}`}
          >
            <span>Доставка</span>
            <Icon name="Arrow" />
          </Link>
        </li>
        <li className={styles.list_item}>
          <Link href='/docs/Оплата.pdf' target='_blank' className={`${pathname === '/payment' ? `${styles.active}` : ''} ${styles.list_link}`}>
            <span>Оплата</span>
            <Icon name="Arrow" />
          </Link>
        </li>
      </ul>
      <div className={styles.bot}>
        <Link
          className={styles.btn + ' btn btn-accent w-full'}
          href={
            'https://wa.me/+77015412461?text=Здравствуйте, я хотел бы стать продавцом на маркеплейсе qlixmed.kz'
          }
          target="_blank"
          onClick={onItem}
        >
          Стать продавцом
        </Link>
        <div className={styles.contacts}>
          <Link
            className={styles.contacts_link + ' link link-accent'}
            onClick={onItem}
            href="#"
          >
            +7 740 075 71 72
          </Link>
          <Link
            className={styles.contacts_link + ' link link-accent'}
            onClick={onItem}
            href="#"
          >
            info@qlixmed.kz
          </Link>
        </div>
      </div>
    </div>
  );
}
