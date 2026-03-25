'use client';
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation';
import { Select } from '../ui/select/select';
import styles from './catalog-category-filter.module.scss';

const sorts = [
  { value: 'popularity', label: 'Популярные' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'newest', label: 'Новинки' },
];

const perPageItems = [
  { value: '15', label: '15' },
  { value: '30', label: '30' },
  { value: '60', label: '60' },
];

export function CatalogCategoryFilter() {
  const { push } = useRouter();
  const pathname = usePathname();
  const { entries } = useSearchParams();
  return (
    <div className={styles.root}>
      <Select
        onChange={event => {
          const current = new URLSearchParams(Array.from(entries())); //
          const value = event.target.value.trim();

          if (!value) {
            current.delete('sortBy');
          } else {
            current.set('sortBy', event.target.value);
          }
          const search = current.toString();
          const query = search ? `?${search}` : '';

          push(`${pathname}${query}`);
        }}
        options={sorts}
      />
      <Select
        options={perPageItems}
        onChange={event => {
          const current = new URLSearchParams(Array.from(entries())); //
          const value = event.target.value.trim();

          if (!value) {
            current.delete('perPage');
          } else {
            current.set('perPage', event.target.value);
          }
          const search = current.toString();
          const query = search ? `?${search}` : '';

          push(`${pathname}${query}`);
        }}
      />
    </div>
  );
}
