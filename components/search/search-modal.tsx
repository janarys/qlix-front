import Link from 'next/link';
import Product from './product/Product';
import styles from './search-modal.module.scss';
import { useEffect, useRef } from 'react';
export function SearchModal({ data, setClosed }: any) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleClickOutside = (event: MouseEvent) => {
    if (ref.current && !ref.current.contains(event.target as Node)) {
      setClosed(true)
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.searchWrapper}>
        <div className={styles.container} ref={ref}>
          {data.length >= 1 ? (
            data.map((item: any, index: number) => {
              return (
                <Link
                  href={`/product/${item.slug}-${item.id}` || ''}
                  onClick={() => setClosed(true)}
                  key={item.id}
                >
                  <Product product={item} />
                </Link>
              );
            })
          ) : (
            <p
              style={{
                display: 'flex',
                justifyContent: 'center',
                fontWeight: 500,
                fontSize: '18px',
                marginTop: '18px',
              }}
            >
              Товаров не найдено
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
