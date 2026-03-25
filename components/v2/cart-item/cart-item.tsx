'use client'

import { TProduct, useCartStore } from "@/store/useCart"
import styles from './cart-item.module.scss'
import useSWR from "swr";
import { fetcher } from "@/helpers/fetcher";
import { Spinner } from "@/components/spinner/spinner";
import { CheckRadio } from "@/components/ui/CheckRadio";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../button/button";
import { Icon } from "@/components/icons";
import { useEffect } from "react";

export function CartItem({ product }: { product: TProduct }) {
    const { selectProduct, incCount, decCount, deleteById, setPrice } = useCartStore()
    const { data, isLoading } = useSWR(
        `${process.env.NEXT_PUBLIC_API_URL}v1/product/detailed/${product.id}`,
        fetcher,
    );

    useEffect(() => {
        if (data) {
            setPrice(data.price, product.id)
        }
    }, [data])

    if (isLoading) {
        return <Spinner />
    }

    return <div className={styles.container}>
        <div className={styles.item}>
            <CheckRadio type='checkbox' checked={product.isSelected} onChange={() => selectProduct(product.id)} />
        </div>
        <div className={styles.image}>
            <Image fill sizes="100% 100%" src={data.images[0] ? data.images[0].path : '/img/placeholder.jpg'} alt={""} />
        </div>
        <Link href={`/product/${data.slug}-${data.id}`} className={styles.link}>
            <h4>{data.product_name}</h4>
            {data.sku ? <p>Код товара: {data.sku} </p> : null}
            {data.sellers[0] ? <p>{data.sellers[0].name}</p> : null}
            <p>{product.quantity} шт.</p>
        </Link>
        <div className={styles.counter}>
            <Button variant="ghost" disabled={product.quantity < 2} onClick={() => decCount(product.id)}>
                <Icon name="Arrow" className={styles.left_arrow} />
            </Button>
            <span>{product.quantity}</span>
            <Button variant="ghost" onClick={() => incCount(product.id)}>
                <Icon name="Arrow" />
            </Button>
        </div>
        <div className={styles.price}>
            <h4>{data.price ? data.price.toLocaleString('fr-FR') + " тг" : "Цена по запросу"}</h4>
            <Button onClick={() => deleteById(product.id)} variant="ghost">
                <Icon name="Trash" />
            </Button>
        </div>
    </div>
}