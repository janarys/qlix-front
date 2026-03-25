import { ICategory } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import styles from './category-card.module.scss'

export function CategoryCard({
  slug,
  category_name,
  image_path,
  image_alt,
  seo_title,
}: ICategory) {
  return (
    <Link className={styles.root} href={`/catalog/${slug}`}>
      <h5 className={styles.title}>{category_name}</h5>
      <div className={styles.image}>
        <Image
          sizes='100% 100%'
          src={image_path || "/img/placeholder.jpg"}
          priority={true}
          fill
          alt={image_alt || seo_title}
          title={seo_title}
        />
      </div>
    </Link>
  );
}
