'use client'

import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs"
import { Section } from "@/components/section/section"
import { CartLeftSide } from "@/components/v2/cart-left-side/cart-left-side"
import { CartRightSide } from "@/components/v2/cart-right-side/cart-right-side"
import { Container } from "@/components/v2/container/container"
import { Main } from "@/components/v2/main/main"
import styles from './page.module.scss'
import { useCartStore } from "@/store/useCart"
import { useEffect, useRef, useState } from "react"
import { Modal } from "@/components/v2/modal/modal"
import { useRouter } from "next/navigation"
import Link from "next/link"




export default function Cart({ searchParams: { success } }: any) {
  const { push } = useRouter()

  const [isMounted, setMounted] = useState(false)

  const { products } = useCartStore()


  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      setMounted(true)
    }

  }, [ref])


  return <Main>
    <Container>
      <Breadcrumbs />
      <div ref={ref} />
      <Section h1 title={"Корзина"}>
        {
          isMounted && products.length ?
            <div className={styles.container}>
              <CartLeftSide />
              <CartRightSide />
            </div>
            :
            <div className={styles.empty}>
              <h3>Корзина пуста</h3>
              <p>Воспользуйтесь поиском, чтобы найти всё, что нужно</p>
            </div>
        }
        {
          success && <Modal close={() => push('/cart')} title="Success">
            Оплата произведена, <Link href={'/orders'}> пререйти в заказы</Link>
          </Modal>
        }
      </Section>
    </Container>
  </Main>
}