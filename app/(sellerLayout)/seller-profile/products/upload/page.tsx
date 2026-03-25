'use client';
import { getCookie } from 'cookies-next';
import { useEffect, useRef, useState } from 'react';
import styles from './page.module.scss';
import useSWR from 'swr';
import { fetcher } from '@/helpers/fetcher';
import { Table } from '@/components/table/table';
import { Spinner } from '@/components/spinner/spinner';
import { useRouter } from 'next/navigation';
export default function UplaodPage() {
  const token = getCookie('token');
  const ref: any = useRef(null);
  const { push } = useRouter();
  const [file, setFile] = useState('');
  const { data, isLoading } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/categories`,
    fetcher,
  );

  const thead = ['Название категории', 'id'];

  const submit = async (e: any) => {
    e.preventDefault();
    const data = new FormData(e.target);
    data.append('category_id', '3');
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}v1/seller/import-products`,
      {
        method: 'POST',
        body: data,
        headers: {
          authorization: `Bearer ${token}`,
        },
      },
    );
    if (res.status === 200) {
      push('/seller-profile/products');
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <main className={`section ${styles.main_container}`}>
      <div className={styles.container}>
        <form onSubmit={submit}>
          <div className={styles.uploadContainer}>
            <div className={styles.upload}>
              <span>{file ? file : 'Загрузите файл'}</span>
              <button
                className="button"
                onClick={e => {
                  e.preventDefault();
                  if (ref.current) {
                    setFile(ref.current.files[0].name);
                    ref.current.click();
                  }
                }}
              >
                Загрузить
              </button>
            </div>
            <input type="file" name="file" hidden ref={ref} />
          </div>
          <button type="submit" className={styles.button}>
            Отправить
          </button>
        </form>
        <div>
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL}v1/seller/import-products-template`}
          >
            Скачать шаблон
          </a>{' '}
          для примера
          <div className={styles.tableWrapper}>
            <Table data={data} thead={thead} temp />
          </div>
        </div>
      </div>
    </main>
  );
}
