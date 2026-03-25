import { ReactNode } from 'react';
import styles from './section.module.scss';
export function Section({
  children,
  title,
  headerContent,
  h1
}: {
  children?: ReactNode;
  title: string;
  headerContent?: ReactNode;
  h1?: boolean
}) {
  return (
    <section className={styles.root}>
      <div className={styles.header}>
        {
          h1 ? <h1 className={styles.title}>{title}</h1> : <h3 className={styles.title}>{title}</h3>
        }
        {headerContent}
      </div>
      {children}
    </section>
  );
}
