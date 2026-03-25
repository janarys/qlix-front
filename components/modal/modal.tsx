'use client';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';
import { Icon } from '../icons';
import styles from './modal.module.scss';
export function Modal({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  const { back } = useRouter();
  return (
    <div className={styles.root}>
      <dialog className={styles.dialog}>
        <div className={styles.header}>
          <h4 className={styles.title}>{title}</h4>
          <Icon name="Close" className={styles.close} onClick={back} />
        </div>
        <div className={styles.content}>{children}</div>
      </dialog>
    </div>
  );
}
