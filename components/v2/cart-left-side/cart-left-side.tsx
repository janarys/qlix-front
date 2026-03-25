'use client'
import { CheckRadio } from '@/components/ui/CheckRadio'
import { useCartStore } from '@/store/useCart'
import { CartItem } from '../cart-item/cart-item'
import styles from './cart-left-side.module.scss'
import { CartDelivery } from '../cart-delivery/cart-delivery'
import { CartPayment } from '../cart-payment/cart-payment'
import { useEffect, useRef, useState } from 'react'
import { Spinner } from '@/components/spinner/spinner'

export function CartLeftSide() {

    const { products, isAllSelected, selectAll, clearCart, deleteById } = useCartStore()
    const [isLoaded, setLoaded] = useState(false)


    const ref: any = useRef(null);

    useEffect(() => {
        ref.current = true;
        setLoaded(true)
    }, []);

    const onDelete = () => {
        if (isAllSelected) {
            clearCart()
        } else {
            products.map((el) => {
                if (el.isSelected) {
                    deleteById(el.id)
                }
            })
        }
    }


    return <div className={styles.container} >
        <div className={styles.list}>
            <div className={styles.header}>
                <CheckRadio type="checkbox" checked={isAllSelected} onChange={() => {
                    selectAll()
                }} />
                <span onClick={selectAll}>Выбрать все</span>
                <span onClick={onDelete}>Удалить выбранные</span>
            </div>
            <div className={styles.items}>
                {isLoaded && products.length ? products.map((item) => <CartItem product={item} key={item.id} />) : null}
            </div>
        </div>
        <div className={styles.additional}>
            <CartDelivery />
            <CartPayment />
        </div>
    </div>
}