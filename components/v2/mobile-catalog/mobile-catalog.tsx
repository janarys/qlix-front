'use client'
import { Icon } from "@/components/icons";
import { CATALOG_LIST } from "@/helpers/catalog";
import Link from "next/link";
import { useState } from "react";
import styles from './mobile-catalog.module.scss';

export function MobileCatalog({ className }: { className: string }) {
    const [isOpen, setOpen] = useState(false)
    return (
        <>
            <div className={className} onClick={() => setOpen(true)}>
                <Icon name={"MobileCatalog"} />
                <span>Каталог</span>
            </div>

            <Menu close={() => setOpen(false)} isOpen={isOpen} />
        </>
    )
}


function Menu({ close, isOpen }: { close: () => void, isOpen: boolean }) {
    const [mainCat, setMainCat]: any = useState(null);
    const onMouseEnterHandler = (item: any) => {
        setMainCat(item);
    };
    if (!isOpen) {
        return null;
    }
    return (
        <div className={styles.container}>
            <div className={styles.header_back} onClick={close}>
                <span>
                    <Icon name="Arrow" className={`${styles.icon} ${styles.reverseIcon}`} />
                </span>
                <h4>Категории</h4>
            </div>
            <ul className={styles.catsContainer}>
                {CATALOG_LIST.map((item: any, index: number) => (
                    <div className={styles.listContainer} key={`${item.id} - ${index}`}>
                        <li
                            className={styles.list}
                            onClick={() => onMouseEnterHandler(item)}
                        >
                            <span
                                className={
                                    mainCat?.slug === item.slug
                                        ? `${styles.link} ${styles.active}`
                                        : styles.link
                                }
                            >
                                <span>{item.category_name}</span>
                                <Icon name="Arrow" className={styles.icon} />
                            </span>
                        </li>
                        {mainCat &&
                            mainCat.id === item.id &&
                            mainCat.sub_categories.map((subCat: any, index: number) => (
                                <ul className={styles.subCats} key={`${subCat.id} - ${index}`}>
                                    <Link
                                        href={`/catalog/${mainCat.slug}/${subCat.slug}`}
                                        onClick={close}
                                        className={styles.sub_list}
                                    >
                                        {subCat.category_name}
                                    </Link>
                                </ul>
                            ))}
                    </div>
                ))}
            </ul>
        </div>
    )
}
