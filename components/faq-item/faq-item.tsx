'use client';
import { useState } from 'react';
import styles from './faq-item.module.scss';
export function FaqItem({ title, text }: { title: string; text: string }) {
  const [isActive, setActive] = useState(false);
  return (
    <li
      className={styles.li}
      style={isActive ? { maxHeight: '500px' } : { maxHeight: '82px' }}
    >
      <div className={styles.container} onClick={() => setActive(old => !old)}>
        <span className={styles.title}>{title}</span>
        <svg
          className={`ico-40 stroke ${styles.icon}`}
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
        >
          <path
            d="M20 8.3335L20 31.6668"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.33594 19.9998L31.6693 19.9998"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className={styles.text} dangerouslySetInnerHTML={{ __html: text }} />
    </li>
  );
}
