'use client';
import { routes } from '@/helpers/constants';
import Link from 'next/link';
import styles from './crumbs.module.scss';
export interface ICrumbs {
  href: string;
  label: string;
}
export default function Crumbs({ crumbs }: { crumbs: ICrumbs[] }) {
  return (
    <ul className={styles.crumbs}>
      <li className={styles.item}>
        <Link href={routes[0].href}>{routes[0].label}</Link>
      </li>
      {crumbs.map(({ href, label }) => (
        <li key={href} className={styles.item}>
          <Link href={href !== '/catalog' ? `${href}` : href}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}
