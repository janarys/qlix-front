'use client'

import { Icon, IIcons } from '@/components/icons'
import { useAuthStore } from '@/store/useAuth'
import { TProduct, TProducts, useCartStore } from '@/store/useCart'
import NextLink from 'next/link'
import { useEffect, useState } from 'react'
import styles from './user-control.module.scss'

export function UserControls() {
    const { isSignedIn } = useAuthStore()
    const [isMounted, setIsMounted] = useState(false);
    const { products } = useCartStore()
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <>
            <Link href={isSignedIn ? "/profile" : "/login"} label={isSignedIn ? "Профиль" : "Войти"} icon="User" />
            <Link href="/orders" label="Мои заказы" icon="Orders" />
            <Link products={products} href="/cart" label="Корзина" icon="ShopingBag" />
        </>
    )
}


function Link({ href, label, icon, products }: { href: string, label: string, icon: IIcons, products?: TProducts }) {
    return <NextLink href={href} className={styles.root}>
        <Icon name={icon} />
        <span>{label}</span>
        {products && products.length > 0 && (
            <span className={styles.count}>
                {products.reduce((acc: number, curr) => {
                    return acc + curr.quantity;
                }, 0)}
            </span>
        )}
    </NextLink>
}