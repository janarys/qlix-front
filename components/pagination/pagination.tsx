'use client'
import { useRouter, useSearchParams } from 'next/navigation';
import ReactPaginate from 'react-paginate';
import { Icon } from '../icons';
import styles from './pagination.module.scss';
import './selected.scss';

export function Pagination({ pageCount, slug, currentPage }: { pageCount: number, slug: string, currentPage: string }) {
  const { push } = useRouter()
  const searchParams = useSearchParams()

  if (pageCount <= 1) {
    return null
  }


  return <ReactPaginate
    breakLabel="..."
    nextLabel={<Next />}
    onPageChange={(e) => push(`${slug}/${e.selected + 1}?${new URLSearchParams(searchParams.toString())}`)}
    pageRangeDisplayed={2}
    initialPage={Number(currentPage) > 1 ? Number(currentPage) - 1 : undefined}
    pageCount={pageCount}
    previousLabel={<Previous />}
    renderOnZeroPageCount={null}
    className={styles.root}
  />
}

function Next() {
  return <div className={styles.next}>
    <Icon name='Arrow' />
  </div>
}

function Previous() {
  return <div className={styles.previous}>
    <Icon name='Arrow' />
  </div>
}