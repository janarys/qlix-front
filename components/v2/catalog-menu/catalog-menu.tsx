import { Icon } from "@/components/icons";
import { CATALOG_LIST, ICatalogList } from "@/helpers/catalog";
import Link from "next/link";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Container } from "../container/container";
import styles from './catalog-menu.module.scss';



export const CatalogMenu = ({ close }: { close: () => void }) => {
    const [subCat, setSubCat] = useState<ICatalogList[] | null>(null)
    const [mainSlug, setMainSlug] = useState<string | null>(null)
    const ref = useRef<HTMLDivElement | null>(null)

    const handleClickOutside = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
            close()
        }
    };

    useEffect(() => {
        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    return (

        <div ref={ref} className={styles.root}>
            <Container>
                <Card style={subCat ? { maxWidth: 'fit-content' } : {}}>
                    <ul className={styles.links}>
                        {CATALOG_LIST.map(({ id, slug, category_name, sub_categories }) => <Link className={`${styles.link}  ${mainSlug === slug ? styles.active : ""}`} href={`/catalog/${slug}`} key={id} onMouseEnter={() => {
                            setMainSlug(slug)
                            setSubCat(sub_categories)
                        }}>
                            <span>{category_name}</span>
                            <Icon name="Arrow" className={styles.icon} />
                        </Link>)}
                    </ul>

                    {subCat && <ul className={styles.links}>
                        {subCat.map(({ id, slug, category_name }) => <Link className={styles.link} href={`/catalog/${mainSlug}/${slug}`} key={id} >
                            <span>{category_name}</span>
                            <Icon name="Arrow" className={styles.icon} />
                        </Link>)}
                    </ul>}
                </Card>

            </Container>
        </div>
    )
}

function Card({ children, style }: { children: ReactNode, style?: {} }) {
    return (
        <div className={styles.card} style={style}>
            {children}
        </div>
    )
}
