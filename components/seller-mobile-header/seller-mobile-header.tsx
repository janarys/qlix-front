'use client';
// import { fetcher } from '@/helpers/fetcher'
// import { useCartStore } from '@/store/useCart'
// import { getCookie } from 'cookies-next'
// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import { useEffect, useState } from 'react'
// import useSWR from 'swr'
import styles from './mobile-navigation.module.scss';
// export function SellerMobileHeader() {
//     const pathname = usePathname()
//     const user = useSWR(`${process.env.NEXT_PUBLIC_API_URL}v1/profile`, fetcher)

//     const store: any = useCartStore()
//     const token = getCookie('token')

//     const cookies = getCookie('cart')
//     const [products, setProducts] = useState([])

//     useEffect(() => {
//         if (cookies) {
//             setProducts(JSON.parse(cookies))
//         } else {
//             setProducts(store.products)
//         }
//     }, [cookies, store])

//     return <div className={styles.container}>
//         <div className={styles.content}>

//             <ul>
//                 <li><Link href="/seller-profile" className={pathname === "/seller-profile" ? styles.active : ""}>Главная</Link></li>
//                 <li><Link href="/seller-profile/products" className={pathname.includes('products') ? styles.active : ""}>Товары и цены</Link></li>
//                 <li><Link href="/seller-profile/orders" className={pathname.includes('orders') ? styles.active : ""}>Заказы</Link></li>
//                 <li><Link href="/seller-profile/feedbacks" className={pathname.includes('feedbacks') ? styles.active : ""}>Отзывы</Link></li>
//             </ul>

//         </div>
//     </div>
// }
import { useState } from 'react';
import { Search } from '../search/search';
import { BurgerModal } from './burger-modal/burger-modal';
export function SellerMobileHeader() {
  const [isOpen, setOpen] = useState(false);
  return (
    <header className={styles.container}>
      <div className={`container ${styles.content}`}>
        <Search />
        <button
          className={`${styles.burger} ${isOpen ? styles.burger_active : ''}`}
          onClick={() => setOpen(old => !old)}
        >
          <span className={styles.burger_line}></span>
        </button>
      </div>
      <BurgerModal isOpen={isOpen} setOpen={setOpen} />
    </header>
  );
}
