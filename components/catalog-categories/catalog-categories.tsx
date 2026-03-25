import Link from 'next/link';
import styles from './catalog-categories.module.scss';
export function CatalogCategories({ data, crumbs }: any) {
  if (!data) {
    return null;
  }

  return (
    <aside className={styles.root}>
      <div>
        <ul className={styles.menu}>
          {data.map((category: any) => (
            <li key={category.id} className={styles.menu_item}>
              <div className={styles.item_container}>
                <div className={styles.menu_item_list_style} />
                <Link
                  style={category.slug ? {} : { cursor: "default", pointerEvents: "none" }}
                  href={category.slug ? `${crumbs}/${category.slug}` : `${crumbs}`}
                >
                  {category.category_name || category.title}
                </Link>
              </div>
              <ul className={styles.sub_menu}>
                {category.sub_categories?.map((el: any) => (
                  <li key={el.id} className={styles.menu_item}>
                    <div className={styles.item_container}>
                      <div className={styles.menu_item_list_style} />
                      <Link href={`${crumbs}/${category.slug}/${el.slug}`}>
                        {el.category_name}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <div></div>
      <div></div>
    </aside>
  );
}
