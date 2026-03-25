'use client'
import { useCartStore } from '@/store/useCart'
import { Button } from '../button/button'
import styles from './cart-right-side.module.scss'
import { useDeliveryStore } from '@/store/useDelivery'
import { useEffect, useRef, useState } from 'react'
import { post } from '@/helpers/fetcher'
import { useCardStore } from '@/store/useCard'
import { Modal } from '../modal/modal'
import { useRouter } from 'next/navigation'
export function CartRightSide() {
    const { products } = useCartStore()
    const { tarifCode, deliverySum, deliveryType, selectedCity, selectedPvz, address } = useDeliveryStore()
    const { selectedCardId } = useCardStore()
    const [isOpen, setOpen] = useState(false)
    const [formMessage, setMessage] = useState<null | string>(null)
    const { push } = useRouter()

    const submit = () => {
        post(`v2/order`, {
            delivery_method: deliveryType,
            payment_method: 'card',
            city_code: selectedCity?.code,
            delivery_point: selectedPvz,
            address: address,
            tariff_code: tarifCode,
            delivery_sum: deliverySum,
            card_id: selectedCardId,
            products: products.map((el) => ({ product_id: el.id, quantity: el.quantity, unit_price: el.price }))
        }).then(res => {
            if (!selectedCity?.code) {
                setOpen(true)
                return setMessage('Выберите город')
            }
            if (deliveryType === 'pvz' && !selectedPvz) {
                setOpen(true)
                return setMessage('Выберите пункт выдачи')
            }
            if (deliveryType === 'courier' && !address) {
                setOpen(true)
                return setMessage('Введите адресс')
            }
            if (res.message?.includes('The card id field is required when payment method is card.')) {
                setOpen(true)
                return setMessage('Выберите карту для оплаты')
            }
            if (res.message?.includes('The delivery point field is required when delivery method is pvz.')) {
                setOpen(true)
                return setMessage('Выберите пункт выдачи')
            }
            if (res.message?.includes('The tariff code field is required')) {
                setOpen(true)
                return setMessage('Выберите тариф')
            }
            if (res.redirect_url) {
                push(res.redirect_url)
            }
        })

    }

    const ref: any = useRef(null);
    useEffect(() => {
        ref.current = true;
    }, []);

    const sum = products.reduce((acc: number, curr: any) => {
        if (curr.price === 0) {
            return "no price"
        } else {
            return acc + curr.price;
        }
    }, 0)

    return <div className={styles.container}>
        <div className={styles.item}>
            <h4>Ваша корзина</h4>
            <h4>
                {ref.current && products.reduce((acc: number, curr) => {
                    return acc + curr.quantity;
                }, 0)}
            </h4>
        </div>
        <div className={styles.item}>
            <h4>Общая стоимость</h4>
            <h4>{ref.current && sum !== 'no price' as any ? sum.toLocaleString('fr-FR') + " тг" : "Цена по запросу"}</h4>
        </div>
        <div className={styles.item}>
            <h4>Способ доставки</h4>
            <a href="#delivery"> {deliveryType === 'courier' ? 'Курьером' : 'Пункт выдачи'}</a>
        </div>
        <div className={styles.item}>
            <h4>Способ оплаты</h4>
            <a href="#payment">Картой</a>
        </div>
        <div className={styles.controls}>
            <Button onClick={submit}>Оформить заказ</Button>
            <Button variant='outlined'>Скачать</Button>
        </div>
        {isOpen && <Modal close={() => setOpen(false)} title="Ошибка">
            {formMessage}
        </Modal>}
    </div>
}