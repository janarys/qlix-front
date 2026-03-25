'use client'
import { Icon, IIcons } from '@/components/icons'
import { useAuthStore } from '@/store/useAuth'
import NextLink from 'next/link'
import { useEffect, useState } from 'react'
import { Container } from '../container/container'
import { MobileCatalog } from '../mobile-catalog/mobile-catalog'
import styles from './mobile-navigation.module.scss'
import { TProduct, TProducts, useCartStore } from '@/store/useCart'
export function MobileNavigation() {
    const { isSignedIn } = useAuthStore()
    const [isMounted, setIsMounted] = useState(false);
    const { products } = useCartStore()

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }
    return <div className={styles.root}>
        <Container>
            <div className={styles.position}>
                <Link href="/" label="Главная" icon="Home" />
                <MobileCatalog className={styles.link} />
                <Link products={products} href="/cart" label="Корзина" icon="Cart" />
                <Link href="/orders" label="Заказы" icon="ShopingBag" />
                {isSignedIn && <Link href="/profile" label="Профиль" icon="User" />}
                {!isSignedIn && <Link href="/login" label="Войти" icon="User" />}
            </div>
        </Container >
    </div >
}

function Link({ href, label, icon, products }: { href: string, label: string, icon: IIcons, products?: TProducts }) {
    return <NextLink href={href} className={styles.link}>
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