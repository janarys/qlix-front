import { PopularProductsSection } from '@/sections/popular-products/popular-products';

import { CategoryCard } from '@/components/category-card/category-card';
import { Section } from '@/components/section/section';
import { ICategory } from '@/types';
import styles from './page.module.scss'
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { Main } from '@/components/v2/main/main';
import { Container } from '@/components/v2/container/container';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic'

async function getAllCategories(): Promise<ICategory[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}v1/category/roots`,
  );
  if (!res.ok) {
    return notFound()
  }
  return res.json();
}

export default async function CatalogsPage() {
  const catRoots = await getAllCategories();

  return (
    <Main>
      <Container>
        <Breadcrumbs popular={{ title: 'Каталог', slug: '/catalog' }} />
        <Section title='Каталог' h1 >
          <div className={styles.root}>
            {catRoots.map(category => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </Section>
        <PopularProductsSection />
      </Container>
    </Main>
  );
}
