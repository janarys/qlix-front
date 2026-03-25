'use client'
import Link from 'next/link'
import styles from './header-top-banner.module.scss'
import { Container } from '../container/container'
import { usePathname } from 'next/navigation'
export function HeaderTopBanner() {
    const pathname = usePathname()
    return <div className={styles.root}>
        <Container>
            <div className={styles.position}>
                <ul className={styles.col}>
                    <li><Link href="tel:+77015412461">+7 (701) 541-24-61</Link></li>
                    <li><Link href="mailto:info@qlixmed.kz">info@qlixmed.kz</Link></li>
                </ul>
                <ul className={styles.col}>
                    <li><Link href=''>Стать продавцом</Link></li>
                    <li><Link href='/about' className={pathname === '/about' ? styles.active : ""}>О компании</Link></li>
                    <li><Link href='/partners' className={pathname === '/partners' ? styles.active : ""}>Партнерам</Link></li>
                    <li><Link href='/faq' className={pathname === '/faq' ? styles.active : ""}>Вопросы и ответы</Link></li>
                    <li><Link href='/delivery' className={pathname === '/delivery' ? styles.active : ""}>Доставка</Link></li>
                    <li><Link href='/docs/Оплата.pdf' target='_blank' className={pathname === '/payment' ? styles.active : ""}>Оплата</Link></li>
                </ul>
            </div>
        </Container>
    </div>
}