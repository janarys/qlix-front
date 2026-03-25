import Image from 'next/image'
import styles from './product-card.module.scss'
import { IProduct } from '@/types'
import { BuyButton } from '../buy'
import { Icon } from '../icons'
import Link from 'next/link'

export function ProductCard({ product }: { product: IProduct }) {
    const price = product.price ? `${product.price.toLocaleString('fr-FR')} ₸` : "Цена по запросу"
    return <Link href={`/product/${product.slug}-${product.id}`} className={styles.root}>
        <div className={styles.image}>
            <Image priority sizes='100% 100%' src={product.image?.path ? product.image.path : '/img/placeholder.jpg'} alt={product.seo_title} fill />
        </div>
        <div className={styles.content}>
            <h4 className={styles.title}>{product.product_name}</h4>
            <p className={styles.description}>{product.description}</p>
            <div className={styles.footer}>
                <p className={`${styles.title} ${styles.price}`} suppressHydrationWarning>{price}</p>
                <BuyButton className={styles.button} product={product}>
                    <Icon name='Cart' />
                </BuyButton>
            </div>
        </div>
    </Link>
}