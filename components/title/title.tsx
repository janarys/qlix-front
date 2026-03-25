import { ReactNode } from 'react';
import styles from './title.module.scss';
export function Title({ children }: { children: ReactNode }) {
  return <h1 className={styles.root}>{children}</h1>;
}
