import { ICategory } from '@/types';
import { CategoryCard } from '@/components/category-card/category-card';
import { Section } from '@/components/section/section';
import { ShowMoreButton } from '@/components/show-more-button/show-more-button';
import styles from './product-categories.module.scss';

async function getAllCategories(): Promise<ICategory[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/';
  const res = await fetch(
    `${apiUrl}v1/category/roots?take=8`,
  );
  if (!res.ok) {
    console.error('Failed to fetch categories:', res.status, res.statusText);
    // Return empty array as fallback instead of throwing error
    return [];
  }
  return res.json();
}

export async function ProductCategoriesSection() {
  const catRoots = await getAllCategories();

  // Don't render the section if no categories are available
  if (!catRoots || catRoots.length === 0) {
    return null;
  }

  return (
    <Section
      title="Каталог"
      headerContent={
        <ShowMoreButton href={'/catalog'} label={'Смотреть больше'} />
      }
    >
      <div className={styles.root}>
        {catRoots.map(category => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>
    </Section>
  );
}
