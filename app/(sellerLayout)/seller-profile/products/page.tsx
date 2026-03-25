'use client';
import { Table } from '@/components/table/table';
import { Select } from '@/components/ui/select/select';
import { fetcher } from '@/helpers/fetcher';
import { getCookie } from 'cookies-next';
import Link from 'next/link';
import { useState } from 'react';
import useSWR, { mutate } from 'swr';
import styles from './page.module.scss';
import { Spinner } from '@/components/spinner/spinner';
export default function SellerProductsPage() {
  const { data, isLoading } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/list`,
    fetcher,
  );
  const [refresh, setRefresh] = useState(false);
  const [value, setValue] = useState('');
  const [search, setSearch] = useState('');
  const options = [
    { value: 'all', label: 'Все товары' },
    { value: 'newest', label: 'Новые' },
    { value: 'popularity', label: 'Популярные' },
    { value: 'cheap', label: 'По возрастанию' },
    { value: 'expensive', label: 'По убыванию' },
    { value: 'rating', label: 'По рейтингу' },
  ];

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <main className={`section ${styles.main_container}`}>
      <div className={styles.container}>
        <h1>Товары и цены</h1>
        {data.data.length ? (
          <>
            <div className={styles.controls}>
              <Select
                options={options}
                className={styles.select}
                onChange={e => setValue(e.target.value)}
              />
              <input
                className={`${styles.search} search`}
                placeholder="Поиск по названию или артикулу"
                onChange={e => setSearch(e.target.value)}
              />
              <Link
                href="/seller-profile/products/add"
                className={styles.button}
              >
                Добавить товар
              </Link>
              <Link
                href="/seller-profile/products/upload"
                className={styles.upload}
              >
                Загрузить товары
              </Link>
            </div>
            <div>
              <ContentSection
                value={value}
                setRefresh={setRefresh}
                refresh={refresh}
                searchQuery={search}
              />
            </div>
          </>
        ) : (
          <div className={styles.noData}>
            <div className={styles.text}>
              <h2>Товаров пока нет</h2>
              <p>Нажмите на кнопку ниже чтобы добавить свои товары</p>
            </div>
            <Link href="/seller-profile/products/add" className={styles.button}>
              Добавить товар
            </Link>
            <Link
              href="/seller-profile/products/upload"
              className={styles.upload}
            >
              Загрузить товары
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

function ContentSection({
  value,
  setRefresh,
  refresh,
  searchQuery,
}: {
  value: string;
  setRefresh: (s: any) => void;
  refresh: boolean;
  searchQuery: string;
}) {
  const { data } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/list?sortBy=${value}&q=${searchQuery}`,
    fetcher,
  );
  const token = getCookie('token');
  const thead = [
    'Артикул',
    'Фото',
    'Наименование товара',
    'Дата создания',
    'Цена',
    'Статус',
    '',
  ];
  const remove = async (id: any) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/seller/product/${id}`, {
      method: 'DELETE',
      headers: {
        authorization: `Bearer ${token}`,
      },
    }).then(res => res.json());
    setRefresh((old: any) => !old);
    mutate(null);
  };
  if (!data) {
    return null;
  }
  return <Table data={data.data} remove={remove} thead={thead} />;
}
