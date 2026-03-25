'use client'

import { CheckRadio } from '@/components/ui/CheckRadio'
import styles from './cart-delivery.module.scss'
import { useDeliveryStore } from '@/store/useDelivery'
import { SelectCity } from '../select-city/select-city'
import { useEffect, useState } from 'react'
import { fetcher, post } from '@/helpers/fetcher'
import { useCartStore } from '@/store/useCart'
export function CartDelivery() {

    const { products } = useCartStore()
    const { setDeliverySum, setTarif, deliveryType, setDeliveryType, selectedCity, address, setAddress, selectPvz, selectedPvz, getTarifs, tarifs } = useDeliveryStore()
    const [pvzList, setPvzList] = useState([])

    const getPvzList = () => {
        fetcher(`${process.env.NEXT_PUBLIC_API_URL}v1/delivery/pickup-points?cityCode=${selectedCity?.code}`).then(res => setPvzList(res.data))
    }

    const getCart = () => {
        return fetcher(`${process.env.NEXT_PUBLIC_API_URL}v3/cart`).then(res => {
            if (res.message === "Корзина пуста") {
                products.map((el) => post(`v3/cart`, { product_id: el.id, quantity: el.quantity }))
            } else {
                return res
            }

        })
    }

    useEffect(() => {
        if (deliveryType === "pvz" && selectedCity) {
            getPvzList()
        }
        if (deliveryType === "pvz" && selectedCity && selectedPvz) {
            getCart().then(res => {
                getTarifs({ deliveryType: deliveryType, sellerId: res.seller.id, selectedCityCode: selectedCity.code, total_weight: res.total_weight })
            })
        }

        if (deliveryType === "courier" && selectedCity) {
            getCart().then(res => {
                getTarifs({ deliveryType: deliveryType, sellerId: res.seller.id, selectedCityCode: selectedCity.code, total_weight: res.total_weight })
            })
        }

    }, [deliveryType, selectedCity, selectedPvz])


    return <div className={styles.container} id="delivery">
        <h3>Способ доставки</h3>
        <div className={styles.item}>
            <CheckRadio type="checkbox" checked={deliveryType === 'pvz'} onChange={() => setDeliveryType('pvz')} />
            <span>Пункт выдачи</span>
        </div>
        <div className={styles.item}>
            <CheckRadio type="checkbox" checked={deliveryType === 'courier'} onChange={() => setDeliveryType('courier')} />
            <span>Курьером</span>
        </div>
        <div className={styles.item}>
            <SelectCity />
        </div>
        {
            deliveryType === 'courier' && selectedCity && <div className={styles.item}>
                <input placeholder='Адрес' value={address} onChange={e => setAddress(e.target.value)} />
            </div>
        }
        {
            deliveryType === 'pvz' && selectedCity && pvzList && <div className={`${styles.item} ${styles.pvzList}`}>
                {
                    pvzList.map((el: any) => <div className={`${styles.pvzItem} ${el.code === selectedPvz ? styles.active : ""}`} key={el.code} onClick={() => selectPvz(el.code)}>
                        {el.location.address}
                    </div>)
                }
            </div>
        }

        {
            tarifs && <div className={`${styles.item} ${styles.pvzList}`}>
                {
                    tarifs.map((el: any) => <div key={el.tariff_code} className={styles.pvzItem} onClick={() => {
                        setTarif(el.tariff_code)
                        setDeliverySum(el.delivery_sum)
                    }
                    }>
                        {el.tariff_description + el.tariff_name + el.delivery_sum + el.calendar_min + " - " + el.calendar_max}
                    </div>
                    )
                }
            </div>
        }

    </div>
}