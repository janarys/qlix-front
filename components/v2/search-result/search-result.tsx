import { ISearchProduct } from "@/types";
import { Container } from "../container/container";
import styles from './search-result.module.scss'
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function SearchResult({ data, close }: { data: ISearchProduct[] | [], close: () => void }) {
    return (
        <div className={styles.root}>
            <div className={styles.content}>
                <Container>
                    {!data.length && <NotFound />}
                    <div className={styles.itemContainer}>
                        {data.length > 0 && data.map((item) => <Item key={item.id} product={item} close={close} />)}
                    </div>
                </Container>
            </div>
        </div>
    )
}

function Item({ product, close }: { product: ISearchProduct, close: () => void }) {
    const { push } = useRouter()
    return <div className={styles.item} onClick={() => {
        push(`/product/${product.slug}-${product.id}`)
        close()
    }}>
        <Image src={product.image?.path || '/img/placeholder.jpg'} alt={"product-image"} width={100} height={100} />
        <div className={styles.itemContainer}>
            <h5 className={styles.itemTitle}>{product.product_name}</h5>
            <p className={styles.itemText}>Код товара: {product.id} </p>
        </div>
    </div>
}

function NotFound() {
    return <div className={styles.notFound}>
        <h4 className={styles.notFoundTitle}>Товары не найдены</h4>
        <p className={`${styles.notFoundText} ${styles.notFoundMainText}`}>Проверьте - правильно ли Вы написали свой запрос</p>
        <div className={styles.notFoundFooter}>
            <span className={`${styles.notFoundText} ${styles.notFoundFooterText}`}>Не смогли найти нужный товар?</span>
            <a href="https://wa.me/77064068946?text=Здравствуйте,%20пишу%20с%20сайта%20Qlixmed.kz.">Связаться с менеджером</a>
        </div>
    </div>
}