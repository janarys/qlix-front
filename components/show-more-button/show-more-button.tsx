import Link from 'next/link';
import styles from './show-more-button.module.scss';
import { Icon } from '../icons';
export function ShowMoreButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link href={href} className={styles.root}>
      <span>{label}</span>
      <Icon name="Arrow" className={styles.icon} />
    </Link>
  );
}
