'use client'

import { Icon } from '@/components/icons'
import styles from './cart-payment.module.scss'
import { fetcher, post } from '@/helpers/fetcher'
import { useAuthStore } from '@/store/useAuth'
import { useState } from 'react'
import { Modal } from '../modal/modal'
import LoginForm from '../login-form/login-form'
import { useRouter } from 'next/navigation'
import useSWR from 'swr'
import { Spinner } from '@/components/spinner/spinner'
import { CheckRadio } from '@/components/ui/CheckRadio'
import { useCardStore } from '@/store/useCard'

export function CartPayment() {
    const { isSignedIn } = useAuthStore()
    const [isOpen, setOpen] = useState(false)
    const { selectCard, selectedCardId } = useCardStore()
    const { push } = useRouter()

    const { data, isLoading } = useSWR(
        `${process.env.NEXT_PUBLIC_API_URL}v1/cards`,
        isSignedIn ? fetcher : null,
    );

    if (isLoading) {
        return <Spinner />
    }

    const addCart = async () => {
        if (isSignedIn) {
            const res = await post('v1/cards', {})
            push(res.redirect_url)
        } else {
            setOpen(true)
        }
    }

    return <div className={styles.container} id="payment">
        <h3>Способ оплаты</h3>
        <div className={styles.item} onClick={addCart} >
            <Icon name='Plus' />
            Привязать карту
            <Icon name="Arrow" className={styles.arrow} />
        </div>
        {
            data && data.length && data.map((el: any) => <div className={styles.item} key={el.id}>
                <CheckRadio type="checkbox" checked={selectedCardId === el.id} onChange={() => selectCard(el.id)} />
                <img src="/img/visa.png" alt="" />
                {el.masked_pan}
            </div>)
        }
        {isOpen && <Modal title='test' close={() => setOpen(false)}>
            <LoginForm isDone={() => setOpen(false)} />
        </Modal>}
    </div>
}