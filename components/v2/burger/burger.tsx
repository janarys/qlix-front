'use client'
import { useState } from 'react'
import styles from './burger.module.scss'
import { BurgerModal } from '../burger-modal/burger-modal'
export function Burger() {
    const [isOpen, setOpen] = useState(false)
    return (<>
        <div className={`${styles.root} ${isOpen ? styles.active : ""}`} onClick={() => setOpen(old => !old)}>
            <div className={styles.burger_line}></div>
            <div className={styles.burger_line}></div>
            <div className={styles.burger_line}></div>
        </div>
        <BurgerModal isOpen={isOpen} setOpen={setOpen} />
    </>
    )
}